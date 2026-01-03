/**
 * Utility: Logger
 * Structured logging with Winston
 * Ensures logs are flushed on process exit (important for crash scenarios)
 */

import winston from 'winston';

// Track all logger instances for flush on exit
const loggerInstances: winston.Logger[] = [];
let exitHandlerInstalled = false;

/**
 * Install process exit handler to flush all logs
 * This ensures error logs are written to disk even if the process crashes
 */
function installExitHandler(): void {
  if (exitHandlerInstalled) return;
  exitHandlerInstalled = true;

  const flushLogs = () => {
    for (const logger of loggerInstances) {
      // End all transports to force flush
      logger.end();
    }
  };

  // Handle normal exit
  process.on('exit', () => {
    flushLogs();
  });

  // Handle SIGINT (Ctrl+C)
  process.on('SIGINT', () => {
    flushLogs();
    process.exit(130);
  });

  // Handle SIGTERM
  process.on('SIGTERM', () => {
    flushLogs();
    process.exit(143);
  });

  // Handle uncaught exceptions - log and flush before dying
  process.on('uncaughtException', (error) => {
    for (const logger of loggerInstances) {
      logger.error(`Uncaught Exception: ${error.message}`, { stack: error.stack });
    }
    flushLogs();
    process.exit(1);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason, promise) => {
    for (const logger of loggerInstances) {
      logger.error(`Unhandled Rejection at: ${promise}`, { reason });
    }
  });
}

export class Logger {
  private logger: winston.Logger;

  constructor(context: string) {
    this.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.printf(({ timestamp, level, message, context: _ctx, ...meta }) => {
          let log = `${timestamp} [${level.toUpperCase()}] [${context}] ${message}`;
          if (Object.keys(meta).length > 0) {
            log += ` ${JSON.stringify(meta)}`;
          }
          return log;
        })
      ),
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(winston.format.colorize(), winston.format.simple()),
        }),
        new winston.transports.File({ 
          filename: 'tdcs.log',
          // Ensure file is flushed immediately for critical logs
          options: { flags: 'a' }
        }),
        // Separate error log for easy debugging
        new winston.transports.File({ 
          filename: 'tdcs-error.log',
          level: 'error',
          options: { flags: 'a' }
        }),
      ],
    });

    // Track for exit flushing
    loggerInstances.push(this.logger);
    installExitHandler();
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.logger.info(message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.logger.warn(message, meta);
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.logger.error(message, meta);
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    this.logger.debug(message, meta);
  }

  /**
   * Force flush all log transports
   * Call this before process exit to ensure all logs are written
   */
  flush(): Promise<void> {
    return new Promise((resolve) => {
      this.logger.end(() => resolve());
    });
  }
}
