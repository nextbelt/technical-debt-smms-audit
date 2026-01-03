# TESTING Debt Report

**Generated:** 2026-01-03 11:23 | **Total:** 170 items

## 📊 Summary

| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |
|:--------|------:|--------:|--------:|-------:|-------:|
| [OTHER](#other) | 167 | 22 | 110 | 35 | 0 |
| [MISSING_MOCK](#missing-mock) | 3 | 3 | 0 | 0 | 0 |

---

<a id="other"></a>

## OTHER

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `main.py` | 878 | API endpoint "/tenant/config" has no corresponding test. |
| 🔴 | `main.py` | 884 | API endpoint "/assets" has no corresponding test. |
| 🔴 | `main.py` | 890 | API endpoint "/maintenance" has no corresponding test. |
| 🔴 | `main.py` | 899 | API endpoint "/" has no corresponding test. |
| 🔴 | `main.py` | 904 | API endpoint "/health" has no corresponding test. |
| 🔴 | `main.py` | 910 | API endpoint "/health/pm-scheduler" has no corresponding test. |
| 🔴 | `main.py` | 931 | API endpoint "/routes-list" has no corresponding test. |
| 🔴 | `main.py` | 949 | API endpoint "/debug/info" has no corresponding test. |
| 🔴 | `main.py` | 972 | API endpoint "/debug/routes" has no corresponding test. |
| 🔴 | `main.py` | 1001 | API endpoint "/debug/database" has no corresponding test. |
| 🔴 | `main.py` | 1054 | API endpoint "/debug/init-roles" has no corresponding test. |
| 🔴 | `main.py` | 1089 | API endpoint "/debug/init-database" has no corresponding test. |
| 🔴 | `main.py` | 1113 | API endpoint "/debug/add-roles" has no corresponding test. |
| 🔴 | `main.py` | 1136 | API endpoint "/debug/create-amzn-tenant" has no corresponding test. |
| 🔴 | `main.py` | 1233 | API endpoint "/api/auth/token" has no corresponding test. |
| 🔴 | `main.py` | 1284 | API endpoint "/api/auth/verify" has no corresponding test. |
| 🔴 | `main.py` | 1414 | API endpoint "/docs" has no corresponding test. |
| 🔴 | `main.py` | 1427 | API endpoint "/test/users" has no corresponding test. |
| 🔴 | `routes/oem.py` | 62 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🔴 | `routes/work_orders.py` | 858 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🔴 | `services/ai_manual_extractor.py` | 595 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🔴 | `services/role_service.py` | 192 | Function uses 'global' keyword 2 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `auth/jwt_verify.py` | 19 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `auth_utils.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `crud/pm_templates.py` | 1 | File has 28 public exports but no corresponding test file found. |
| 🟠 | `main.py` | 1 | File has 19 public exports but no corresponding test file found. |
| 🟠 | `middleware/permission_middleware.py` | 1 | File has 14 public exports but no corresponding test file found. |
| 🟠 | `middleware/tenant_context.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `routes/admin.py` | 1 | File has 10 public exports but no corresponding test file found. |
| 🟠 | `routes/ai_features.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟠 | `routes/ai_routes.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `routes/approval_workflow.py` | 1 | File has 12 public exports but no corresponding test file found. |
| 🟠 | `routes/asset_import.py` | 1 | File has 18 public exports but no corresponding test file found. |
| 🟠 | `routes/asset_import.py` | 760 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `routes/asset_safety_templates.py` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `routes/assets.py` | 1 | File has 13 public exports but no corresponding test file found. |
| 🟠 | `routes/audit.py` | 1 | File has 16 public exports but no corresponding test file found. |
| 🟠 | `routes/billing.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `routes/config.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `routes/crews.py` | 1 | File has 14 public exports but no corresponding test file found. |
| 🟠 | `routes/cycle_counting.py` | 1 | File has 25 public exports but no corresponding test file found. |
| 🟠 | `routes/downtime.py` | 1 | File has 35 public exports but no corresponding test file found. |
| 🟠 | `routes/fmea.py` | 1 | File has 38 public exports but no corresponding test file found. |
| 🟠 | `routes/fmea.py` | 183 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `routes/import_data.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `routes/import_manager.py` | 1 | File has 11 public exports but no corresponding test file found. |
| 🟠 | `routes/iot_integration.py` | 1 | File has 20 public exports but no corresponding test file found. |
| 🟠 | `routes/iso14224.py` | 1 | File has 41 public exports but no corresponding test file found. |
| 🟠 | `routes/maintenance.py` | 1 | File has 11 public exports but no corresponding test file found. |
| 🟠 | `routes/maintenance_plans.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟠 | `routes/material_import.py` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `routes/meter_tracking.py` | 1 | File has 17 public exports but no corresponding test file found. |
| 🟠 | `routes/oem.py` | 1 | File has 11 public exports but no corresponding test file found. |
| 🟠 | `routes/pm_programs.py` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `routes/pm_schedules.py` | 1 | File has 13 public exports but no corresponding test file found. |
| 🟠 | `routes/qr_scanner.py` | 1 | File has 11 public exports but no corresponding test file found. |
| 🟠 | `routes/requisitions.py` | 1 | File has 9 public exports but no corresponding test file found. |
| 🟠 | `routes/roles.py` | 1 | File has 10 public exports but no corresponding test file found. |
| 🟠 | `routes/scheduled_reports.py` | 1 | File has 15 public exports but no corresponding test file found. |
| 🟠 | `routes/signup.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `routes/spare_parts.py` | 1 | File has 26 public exports but no corresponding test file found. |
| 🟠 | `routes/technicians.py` | 1 | File has 12 public exports but no corresponding test file found. |
| 🟠 | `routes/template_generator.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟠 | `routes/tenant_config.py` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `routes/user_import.py` | 1 | File has 13 public exports but no corresponding test file found. |
| 🟠 | `routes/user_schedules.py` | 1 | File has 9 public exports but no corresponding test file found. |
| 🟠 | `routes/users.py` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `routes/work_order_safety_acknowledgments.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `routes/work_orders.py` | 1 | File has 18 public exports but no corresponding test file found. |
| 🟠 | `services/ai_listener.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `services/fmea_risk_calculator.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `services/pm_auto_wo_generator.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `services/pm_scheduler.py` | 172 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/pm_scheduler.py` | 217 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/pm_scheduler.py` | 228 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/pm_scheduler.py` | 234 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/pm_scheduler.py` | 240 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/report_scheduler.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟠 | `services/report_scheduler.py` | 311 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/report_scheduler.py` | 348 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/report_scheduler.py` | 359 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/report_scheduler.py` | 365 | Function uses 'global' keyword 1 time(s). Global state makes unit testing difficult. Consider passing state as parameters. |
| 🟠 | `services/user_sync.py` | 1 | File has 12 public exports but no corresponding test file found. |
| 🟠 | `utils/audit_hash.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `utils/audit_logger.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `utils/work_order_sla.py` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `crud/asset_manual.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟡 | `crud/import_crud.py` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟡 | `middleware/rls_context.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `routes/core_enterprise.py` | 1 | File has 17 public exports but no corresponding test file found. |
| 🟡 | `routes/equipment.py` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟡 | `routes/iso14224_equipment.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `routes/oem_import.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟡 | `routes/pm_templates.py` | 1 | File has 13 public exports but no corresponding test file found. |
| 🟡 | `services/import_executor.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `services/import_validator_adapter.py` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟡 | `services/pm_scheduler.py` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟡 | `utils/auth.py` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `utils/errors.py` | 1 | File has 7 public exports but no corresponding test file found. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `api/enhancedApi.ts` | 1 | File has 53 public exports but no corresponding test file found. |
| 🟠 | `api/modules/assets.api.ts` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `api/modules/inventory.api.ts` | 1 | File has 18 public exports but no corresponding test file found. |
| 🟠 | `api/modules/maintenance.api.ts` | 1 | File has 9 public exports but no corresponding test file found. |
| 🟠 | `api/modules/oem.api.ts` | 1 | File has 10 public exports but no corresponding test file found. |
| 🟠 | `api/modules/reports.api.ts` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `api/modules/workOrders.api.ts` | 1 | File has 15 public exports but no corresponding test file found. |
| 🟠 | `api/smmsApi.ts` | 1 | File has 76 public exports but no corresponding test file found. |
| 🟠 | `components/audit/AuditContext.tsx` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `components/ui/theme.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `constants/chartColors.ts` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟠 | `constants/index.ts` | 1 | File has 19 public exports but no corresponding test file found. |
| 🟠 | `features/administration/components/TenantManagementModals.tsx` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `features/approvals/api/approvalsApi.ts` | 1 | File has 19 public exports but no corresponding test file found. |
| 🟠 | `features/approvals/hooks/useApprovalQueries.ts` | 1 | File has 20 public exports but no corresponding test file found. |
| 🟠 | `features/assets/components/asset-detail/useAssetDetail.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `features/assets/components/assets-management/assets-management.constants.ts` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `features/auth/AuthContext.tsx` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `features/cycle-counting/api/cycleCountApi.ts` | 1 | File has 18 public exports but no corresponding test file found. |
| 🟠 | `features/cycle-counting/hooks/useCycleCountQueries.ts` | 1 | File has 19 public exports but no corresponding test file found. |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 1 | File has 31 public exports but no corresponding test file found. |
| 🟠 | `features/downtime/hooks/useDowntimeQueries.ts` | 1 | File has 32 public exports but no corresponding test file found. |
| 🟠 | `features/fmea/api/fmeaApi.ts` | 1 | File has 37 public exports but no corresponding test file found. |
| 🟠 | `features/fmea/hooks/useFMEAQueries.ts` | 1 | File has 36 public exports but no corresponding test file found. |
| 🟠 | `features/home/components/signup/signup.types.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟠 | `features/iot/api/iotApi.ts` | 1 | File has 23 public exports but no corresponding test file found. |
| 🟠 | `features/iot/hooks/useIoTQueries.ts` | 1 | File has 24 public exports but no corresponding test file found. |
| 🟠 | `features/meters/api/meterApi.ts` | 1 | File has 20 public exports but no corresponding test file found. |
| 🟠 | `features/meters/hooks/useMeterQueries.ts` | 1 | File has 19 public exports but no corresponding test file found. |
| 🟠 | `features/planning/components/pm-dashboard/pm-dashboard.utils.ts` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `features/planning/components/template-builder/template-builder.constants.ts` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `features/planning/components/template-builder/template-builder.utils.ts` | 1 | File has 11 public exports but no corresponding test file found. |
| 🟠 | `features/planning/utils/capacityHelpers.ts` | 1 | File has 20 public exports but no corresponding test file found. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `features/reports/components/executive/executive.utils.ts` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟠 | `features/reports/components/executive/kpiBuilders.ts` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟠 | `features/reports/utils/exportService.ts` | 1 | File has 10 public exports but no corresponding test file found. |
| 🟠 | `features/scheduled-reports/api/reportsApi.ts` | 1 | File has 15 public exports but no corresponding test file found. |
| 🟠 | `features/scheduled-reports/hooks/useReportsQueries.ts` | 1 | File has 15 public exports but no corresponding test file found. |
| 🟠 | `hooks/useDataQueries.ts` | 1 | File has 26 public exports but no corresponding test file found. |
| 🟠 | `hooks/useISO14224.ts` | 1 | File has 41 public exports but no corresponding test file found. |
| 🟠 | `hooks/useWebSocket.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟠 | `utils/offlineSync.tsx` | 1 | File has 9 public exports but no corresponding test file found. |
| 🟡 | `api/importApi.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/components/crew-management/crew-management.constants.ts` | 1 | File has 5 public exports but no corresponding test file found. |
| 🟡 | `features/administration/components/technician-management/technician-management.constants.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/components/technician-management/technician-management.utils.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/administration/pages/audit-system/audit-system.utils.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/pages/audit-system/useAuditSystemData.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/pages/core-enterprise/core-enterprise.constants.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/pages/core-enterprise/core-enterprise.utils.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/fmea/pages/worksheet-detail/worksheet-detail.constants.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/fmea/pages/worksheet-detail/worksheet-detail.utils.ts` | 1 | File has 4 public exports but no corresponding test file found. |
| 🟡 | `features/home/components/dashboard/dashboard.utils.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/home/pages/landing-page/landing-page.constants.ts` | 1 | File has 14 public exports but no corresponding test file found. |
| 🟡 | `features/planning/components/pm-dashboard/pm-dashboard.constants.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/reports/components/DashboardStates.tsx` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/reports/utils/formatters.ts` | 1 | File has 6 public exports but no corresponding test file found. |
| 🟡 | `features/reports/utils/kpiConfig.ts` | 1 | File has 7 public exports but no corresponding test file found. |
| 🟡 | `features/spare-parts/constants/sparePart.constants.ts` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `features/work/constants/work.constants.ts` | 1 | File has 16 public exports but no corresponding test file found. |
| 🟡 | `features/work/utils/pdf.utils.ts` | 1 | File has 12 public exports but no corresponding test file found. |
| 🟡 | `utils/sanitize.ts` | 1 | File has 11 public exports but no corresponding test file found. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `auth/permissions.ts` | 1 | File has 8 public exports but no corresponding test file found. |
| 🟠 | `components/SyncStatusIndicator.tsx` | 1 | File has 3 public exports but no corresponding test file found. |
| 🟡 | `constants/layout.ts` | 1 | File has 4 public exports but no corresponding test file found. |


---

<a id="missing-mock"></a>

## MISSING_MOCK

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `main.py` | 803 | API endpoint "/tenant/config/mock" has no corresponding test. |
| 🔴 | `main.py` | 821 | API endpoint "/assets/mock" has no corresponding test. |
| 🔴 | `main.py` | 853 | API endpoint "/maintenance/mock" has no corresponding test. |


---

