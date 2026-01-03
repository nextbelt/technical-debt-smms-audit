# PERFORMANCE Debt Report

**Generated:** 2026-01-03 11:23 | **Total:** 316 items

## 📊 Summary

| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |
|:--------|------:|--------:|--------:|-------:|-------:|
| [UNBOUNDED_QUERY](#unbounded-query) | 194 | 91 | 103 | 0 | 0 |
| [OTHER](#other) | 116 | 8 | 4 | 100 | 4 |
| [MISSING_CACHE](#missing-cache) | 3 | 0 | 0 | 3 | 0 |
| [N_PLUS_ONE](#n-plus-one) | 2 | 1 | 1 | 0 | 0 |
| [SYNC_IN_ASYNC](#sync-in-async) | 1 | 1 | 0 | 0 | 0 |

---

<a id="unbounded-query"></a>

## UNBOUNDED_QUERY

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `routes/admin.py` | 490 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/admin.py` | 735 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/ai_routes.py` | 566 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/analytics.py` | 326 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/analytics.py` | 336 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/audit.py` | 452 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/audit.py` | 492 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/audit.py` | 519 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/downtime.py` | 560 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/downtime.py` | 886 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/downtime.py` | 1007 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/downtime.py` | 1086 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/downtime.py` | 1138 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/oem.py` | 708 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/oem.py` | 791 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/oem.py` | 928 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/requisitions.py` | 235 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/roles.py` | 494 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/roles.py` | 656 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/roles.py` | 784 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 91 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 466 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 496 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 669 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 746 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 825 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 969 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 1018 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 1029 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/spare_parts.py` | 1119 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/work_orders.py` | 398 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/work_orders.py` | 439 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `routes/work_orders.py` | 1260 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 159 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 276 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 387 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 442 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 537 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/ai_chat_service.py` | 634 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/analytics_service.py` | 98 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/analytics_service.py` | 209 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/analytics_service.py` | 292 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 458 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 895 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 943 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1167 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1321 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1354 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1439 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1501 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1568 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1837 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/downtime_service.py` | 1991 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `services/role_service.py` | 104 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `crud/asset_manual.py` | 50 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `crud/asset_manual.py` | 62 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `crud/asset_manual.py` | 144 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `crud/pm_templates.py` | 127 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `crud/pm_templates.py` | 427 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/approval_workflow.py` | 158 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/approval_workflow.py` | 319 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/approval_workflow.py` | 414 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/approval_workflow.py` | 482 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/approval_workflow.py` | 493 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/asset_hierarchy.py` | 115 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/asset_hierarchy.py` | 186 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/asset_hierarchy.py` | 218 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/asset_hierarchy.py` | 435 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/assets.py` | 475 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/billing.py` | 144 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/core_enterprise.py` | 318 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/core_enterprise.py` | 345 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/core_enterprise.py` | 381 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/crews.py` | 214 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/cycle_counting.py` | 816 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/honeypot.py` | 294 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 248 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 330 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 490 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 602 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 758 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 936 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/iot_integration.py` | 1013 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/maintenance.py` | 188 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/maintenance.py` | 279 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/maintenance.py` | 295 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/maintenance_plans.py` | 176 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 259 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 423 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 466 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 535 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 638 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 664 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 906 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 950 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 955 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/meter_tracking.py` | 972 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/pm_programs.py` | 252 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/pm_schedules.py` | 396 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/qr_scanner.py` | 184 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/scheduled_reports.py` | 166 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/scheduled_reports.py` | 427 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/technicians.py` | 418 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/technicians.py` | 534 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/technicians.py` | 608 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/technicians.py` | 624 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/technicians.py` | 729 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/user_schedules.py` | 122 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/users.py` | 76 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `routes/work_order_safety_acknowledgments.py` | 152 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/ai_chat_service_optimized.py` | 160 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/ai_chat_service_optimized.py` | 202 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/audit_service.py` | 298 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/audit_service.py` | 457 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/comprehensive_kpi_service.py` | 155 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/comprehensive_kpi_service.py` | 171 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/comprehensive_kpi_service.py` | 313 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/comprehensive_kpi_service.py` | 443 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/comprehensive_kpi_service.py` | 613 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/depreciation_service.py` | 362 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/depreciation_service.py` | 415 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/depreciation_service.py` | 501 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/depreciation_service.py` | 584 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/depreciation_service.py` | 646 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/fmea_service.py` | 662 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 485 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 628 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 643 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 657 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 790 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 833 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/iso14224_service.py` | 847 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/pm_auto_wo_generator.py` | 363 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/pm_auto_wo_generator.py` | 471 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/pm_scheduler.py` | 104 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/report_scheduler.py` | 86 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/report_scheduler.py` | 152 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/report_scheduler.py` | 184 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 115 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 126 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 152 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 214 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 366 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 426 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 539 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 679 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/reports_service.py` | 760 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 161 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 243 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 271 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 294 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 300 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/roles_service.py` | 398 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/trial_expiration_service.py` | 73 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/trial_expiration_service.py` | 229 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `services/user_sync.py` | 212 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🟠 | `utils/audit_logger.py` | 225 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 31 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 32 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 33 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 37 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 42 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 43 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 149 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 152 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 160 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 166 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 173 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 178 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 186 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 190 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 198 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 201 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 288 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 291 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 326 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 329 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 337 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 342 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 349 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 354 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 355 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 363 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 366 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 367 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 379 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 384 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 385 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 437 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 451 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 502 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 511 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 519 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 528 | Unbounded database query without LIMIT. Add pagination to prevent memory issues. |


---

<a id="other"></a>

## OTHER

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟡 | `Dashboard.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `services/ai_chat_service.py` | 1428 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🔴 | `services/ai_chat_service.py` | 1429 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🔴 | `services/ai_chat_service.py` | 1436 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🔴 | `services/ai_chat_service.py` | 1437 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🔴 | `services/ai_chat_service.py` | 1444 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🔴 | `services/ai_chat_service.py` | 1445 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🟠 | `services/iso14224_service.py` | 734 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🟠 | `services/iso14224_service.py` | 761 | SELECT * without LIMIT clause. Specify columns and add pagination. |
| 🟠 | `services/iso14224_service.py` | 783 | SELECT * without LIMIT clause. Specify columns and add pagination. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `features/downtime/api/downtimeApi.ts` | 384 | setInterval without clearInterval. Store interval ID and clear on cleanup. |
| 🟡 | `components/Navigation.backup.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `components/Navigation.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `components/data-display/ColumnVisibilityControl.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/components/CrewManagement.tsx` | 1 | Found 10 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/components/TechnicianManagement.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/pages/RolesManagement.tsx` | 1 | Found 11 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/pages/RolesManagement.tsx` | 418 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/SuperAdminDashboard.tsx` | 1 | Found 14 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/pages/SuperAdminDashboard.tsx` | 554 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/SuperAdminDashboard.tsx` | 592 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/SuperAdminDashboard.tsx` | 707 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/SuperAdminDashboard.tsx` | 715 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/UserDetailPage.tsx` | 1 | Found 10 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/pages/UserManagement.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/administration/pages/UserManagement.tsx` | 596 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/UserManagement.tsx` | 649 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/administration/pages/UserManagement.tsx` | 658 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/ai-chat/GlobalAIChat.tsx` | 1 | Found 8 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/components/AssetSafetyTemplate.tsx` | 375 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 1 | Found 15 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 702 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/components/assets-management/AssetsTable.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/components/assets-management/CreateAssetModal.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/components/assets-management/assets-management.utils.ts` | 212 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/components/assets-management/assets-management.utils.ts` | 218 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/components/assets-management/assets-management.utils.ts` | 219 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/pages/AssetDetail.tsx` | 1 | Found 8 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/pages/AssetsManagement.tsx` | 1 | Found 8 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/pages/ISOHierarchyPage.tsx` | 1 | Found 19 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/pages/OEMDetail.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/pages/OEMDetail.tsx` | 393 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/pages/OEMList.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/assets/pages/OEMList.tsx` | 284 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/pages/OEMList.tsx` | 319 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/assets/pages/OEMList.tsx` | 327 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 1 | Found 12 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 1 | Found 11 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1 | Found 22 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1 | Found 33 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/downtime/pages/QRScannerPage.tsx` | 1 | Found 8 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/fmea/components/CriticalityMatrix.tsx` | 93 | useMemo with empty deps array never updates. Consider if this is intentional. |
| 🟡 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/fmea/components/FMEAItemsGrid.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/fmea/pages/FMEADashboard.tsx` | 1 | Found 15 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/fmea/pages/WorksheetDetailPage.tsx` | 1 | Found 11 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/home/pages/LandingPage.tsx` | 1 | Found 14 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/iot/pages/AlertsPage.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/iot/pages/GatewaysPage.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/iot/pages/IoTDashboardPage.tsx` | 1 | Found 16 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/iot/pages/SensorsPage.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/meters/pages/MetersListPage.tsx` | 1 | Found 7 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/components/CapacityOverview.tsx` | 183 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/components/PMCalendarGrid.tsx` | 73 | useMemo with empty deps array never updates. Consider if this is intentional. |
| 🟡 | `features/planning/components/capacity/ActionRequiredTable.tsx` | 64 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/components/capacity/TechnicianGrid.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 245 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 292 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 300 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/AIChat.tsx` | 1 | Found 8 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 1 | Found 10 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 305 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 350 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 444 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 446 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/CapacityLivePage.tsx` | 1288 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/PMAssignTemplate.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/PMAssignTemplate.tsx` | 44 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/PMAssignTemplate.tsx` | 45 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/PMAssignTemplate.tsx` | 84 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/PMAssignTemplate.tsx` | 314 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/planning/pages/PMCalendarPage.tsx` | 1 | Found 14 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/PMDashboard.tsx` | 1 | Found 16 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/PMPrograms.tsx` | 1 | Found 12 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/PMTemplateBuilder.tsx` | 1 | Found 15 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 1 | Found 12 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/purchasing/pages/PurchaseOrders.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/purchasing/pages/PurchaseOrders.tsx` | 418 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/purchasing/pages/PurchaseOrders.tsx` | 462 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/purchasing/pages/PurchaseOrders.tsx` | 469 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/purchasing/pages/Requisitions.tsx` | 1 | Found 16 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/purchasing/pages/Requisitions.tsx` | 654 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/purchasing/pages/Requisitions.tsx` | 700 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/purchasing/pages/Requisitions.tsx` | 707 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/scheduled-reports/pages/ScheduledReportsDashboardPage.tsx` | 1 | Found 14 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 1 | Found 21 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 826 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 852 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 860 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/work/components/WorkOrderLabor.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/components/WorkOrderOverview.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/components/WorkOrderParts.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 1 | Found 9 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/components/WorkOrderTasks.tsx` | 1 | Found 6 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/pages/WorkOrdersListPage.tsx` | 1 | Found 26 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |
| 🟡 | `features/work/pages/WorkOrdersListPage.tsx` | 1231 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/work/pages/WorkOrdersListPage.tsx` | 1279 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟡 | `features/work/pages/WorkOrdersListPage.tsx` | 1288 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟢 | `features/administration/components/technician-management/useTechnicianManagement.ts` | 33 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟢 | `features/administration/components/technician-management/useTechnicianManagement.ts` | 38 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟢 | `features/fmea/pages/worksheet-detail/worksheet-detail.utils.ts` | 14 | Chained filter().map() iterates twice. Consider using .reduce() or flatMap() for single pass. |
| 🟢 | `hooks/TenantFeaturesProvider.tsx` | 83 | useMemo with empty deps array never updates. Consider if this is intentional. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `lib/syncService.ts` | 55 | Event listener added without corresponding removeEventListener. Add cleanup in useEffect return or componentWillUnmount. |
| 🔴 | `lib/syncService.ts` | 96 | setInterval without clearInterval. Store interval ID and clear on cleanup. |
| 🟡 | `components/work-orders/TaskList.tsx` | 1 | Found 13 inline arrow functions in event handlers. These create new references on each render. Use useCallback for optimization. |


---

<a id="missing-cache"></a>

## MISSING_CACHE

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟡 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 121 | Accessing .length in loop condition. Cache length in a variable for better performance. |
| 🟡 | `features/downtime/components/AttachmentUploader.tsx` | 92 | Accessing .length in loop condition. Cache length in a variable for better performance. |
| 🟡 | `features/downtime/components/SplitEventModal.tsx` | 133 | Accessing .length in loop condition. Cache length in a variable for better performance. |


---

<a id="n-plus-one"></a>

## N_PLUS_ONE

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 409 | N+1 Query: Database call inside loop (depth: 1). Use batch fetching or eager loading. |
| 🟠 | `components/forms/HierarchicalLocationPicker.tsx` | 104 | N+1 Query: Database call inside loop (depth: 1). Use batch fetching or eager loading. |


---

<a id="sync-in-async"></a>

## SYNC_IN_ASYNC

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `routes/admin.py` | 988 | Synchronous operation in async context blocks event loop. Use async alternatives. |


---

