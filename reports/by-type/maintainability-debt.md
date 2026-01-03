# MAINTAINABILITY Debt Report

**Generated:** 2026-01-03 11:23 | **Total:** 706 items

## 📊 Summary

| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |
|:--------|------:|--------:|--------:|-------:|-------:|
| [HIGH_COMPLEXITY](#high-complexity) | 359 | 138 | 207 | 14 | 0 |
| [OTHER](#other) | 347 | 91 | 236 | 20 | 0 |

---

<a id="high-complexity"></a>

## HIGH_COMPLEXITY

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `Dashboard.tsx` | 93 | Cognitive complexity: 53 (threshold: 15). Nested structures increase weight. |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `middleware/rls_context.py` | 31 | Cognitive complexity: 46 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `middleware/tenant_context.py` | 59 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `middleware/tenant_security.py` | 72 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `middleware/token_refresh.py` | 165 | Cognitive complexity: 32 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/admin.py` | 803 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/admin.py` | 842 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/admin.py` | 944 | Cognitive complexity: 43 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/ai_routes.py` | 298 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/ai_routes.py` | 469 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/analytics.py` | 242 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 53 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 431 | Cognitive complexity: 32 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 557 | Cognitive complexity: 50 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 760 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 915 | Cognitive complexity: 42 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/audit.py` | 94 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/downtime.py` | 320 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/downtime.py` | 345 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/downtime.py` | 599 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/downtime.py` | 654 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/material_import.py` | 56 | Cognitive complexity: 97 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/material_import.py` | 312 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/material_import.py` | 395 | Cognitive complexity: 88 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/meter_tracking.py` | 590 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 62 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 118 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 396 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 655 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 770 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 1080 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem_import.py` | 201 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/requisitions.py` | 402 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 167 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 323 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 475 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 602 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 761 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 945 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/scheduled_reports.py` | 525 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/session.py` | 47 | Cognitive complexity: 45 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/signup.py` | 182 | Cognitive complexity: 51 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/signup.py` | 606 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/template_generator.py` | 331 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/user_import.py` | 384 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 89 | Cognitive complexity: 37 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 284 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 364 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 990 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `services/ai_chat_service.py` | 510 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. |
| 🔴 | `services/ai_chat_service.py` | 771 | Cognitive complexity: 228 (threshold: 15). Nested structures increase weight. |
| 🔴 | `services/ai_manual_extractor.py` | 285 | Cognitive complexity: 35 (threshold: 15). Nested structures increase weight. |
| 🔴 | `services/role_service.py` | 66 | Cognitive complexity: 46 (threshold: 15). Nested structures increase weight. |
| 🟠 | `auth_utils.py` | 92 | Cognitive complexity: 32 (threshold: 15). Nested structures increase weight. |
| 🟠 | `auth_utils.py` | 178 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `crud/pm_templates.py` | 189 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `main.py` | 1002 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `middleware/validation.py` | 43 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/ai_features.py` | 453 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/asset_hierarchy.py` | 85 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/asset_hierarchy.py` | 279 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/crews.py` | 522 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/import_data.py` | 164 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/iot_integration.py` | 600 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/meter_tracking.py` | 774 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/mfa.py` | 287 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/pm_schedules.py` | 376 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/pm_templates.py` | 324 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `routes/webhooks.py` | 56 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `services/ai_chat_service.py` | 113 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 244 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 356 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 606 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 705 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 1405 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_chat_service.py` | 1624 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_manual_extractor.py` | 228 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_manual_extractor.py` | 406 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/ai_service.py` | 190 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/depreciation_service.py` | 398 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/downtime_service.py` | 407 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/downtime_service.py` | 1714 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/import_validator_adapter.py` | 34 | Cognitive complexity: 32 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/pii_service.py` | 422 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/pm_auto_wo_generator.py` | 160 | Cognitive complexity: 89 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/pm_auto_wo_generator.py` | 347 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/pm_auto_wo_generator.py` | 481 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/reports_service.py` | 744 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/role_service.py` | 128 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/role_service.py` | 192 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `services/webhook_delivery.py` | 295 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🟠 | `utils/audit_hash.py` | 119 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟡 | `auth/jwt_verify.py` | 19 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟡 | `services/ai_service.py` | 342 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟡 | `services/coupa_integration_service.py` | 170 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟡 | `services/pm_scheduler.py` | 70 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `api/smmsApi.ts` | 15 | Cognitive complexity: 55 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🔴 | `components/TrialBanner.tsx` | 36 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 95 | Cognitive complexity: 53 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 50 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/components/UserScheduleModal.tsx` | 26 | Cognitive complexity: 57 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/BillingSettings.tsx` | 66 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 30 | Cognitive complexity: 83 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 60 | Cognitive complexity: 163 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 137 | Cognitive complexity: 66 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 72 | Cognitive complexity: 63 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 82 | Cognitive complexity: 195 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 249 | Cognitive complexity: 53 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 250 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/ai-chat/GlobalAIChat.tsx` | 53 | Cognitive complexity: 45 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 99 | Cognitive complexity: 101 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 107 | Cognitive complexity: 51 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 121 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/AIDataSubTabs.tsx` | 101 | Cognitive complexity: 61 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/AssetSafetyTemplate.tsx` | 77 | Cognitive complexity: 68 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 131 | Cognitive complexity: 47 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 249 | Cognitive complexity: 75 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/AssetsManagement.tsx` | 38 | Cognitive complexity: 39 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 267 | Cognitive complexity: 198 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 404 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 455 | Cognitive complexity: 65 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 761 | Cognitive complexity: 26 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1369 | Cognitive complexity: 40 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1398 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 20 | Cognitive complexity: 92 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 34 | Cognitive complexity: 79 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 122 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 8 | Cognitive complexity: 65 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 32 | Cognitive complexity: 210 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 47 | Cognitive complexity: 43 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 51 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 133 | Cognitive complexity: 48 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 142 | Cognitive complexity: 37 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/auth/AuthContext.tsx` | 232 | Cognitive complexity: 61 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/components/SplitEventModal.tsx` | 46 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/components/VoiceCommandOverlay.tsx` | 104 | Cognitive complexity: 120 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/components/VoiceCommandOverlay.tsx` | 133 | Cognitive complexity: 38 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/hooks/useDowntimeQueries.ts` | 451 | Cognitive complexity: 53 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/hooks/useDowntimeQueries.ts` | 453 | Cognitive complexity: 45 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1072 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1387 | Cognitive complexity: 35 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 130 | Cognitive complexity: 103 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 490 | Cognitive complexity: 75 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/fmea/components/CriticalityMatrix.tsx` | 73 | Cognitive complexity: 34 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/fmea/pages/FMEADashboard.tsx` | 389 | Cognitive complexity: 57 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/components/ApplyPMTasksModal.tsx` | 26 | Cognitive complexity: 37 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/components/CapacityOverview.tsx` | 79 | Cognitive complexity: 96 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 59 | Cognitive complexity: 99 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/AIChat.tsx` | 46 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 203 | Cognitive complexity: 179 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 305 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 462 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 97 | Cognitive complexity: 34 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMAssignTemplate.tsx` | 20 | Cognitive complexity: 43 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 45 | Cognitive complexity: 169 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 107 | Cognitive complexity: 94 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 121 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMTemplateBuilder.tsx` | 23 | Cognitive complexity: 82 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 141 | Cognitive complexity: 77 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 64 | Cognitive complexity: 119 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 162 | Cognitive complexity: 40 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 63 | Cognitive complexity: 176 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 360 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 132 | Cognitive complexity: 43 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 100 | Cognitive complexity: 255 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 229 | Cognitive complexity: 136 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 230 | Cognitive complexity: 102 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderChecklist.tsx` | 12 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 38 | Cognitive complexity: 71 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderSafety.tsx` | 26 | Cognitive complexity: 54 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 70 | Cognitive complexity: 64 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 328 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 90 | Cognitive complexity: 108 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 363 | Cognitive complexity: 63 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 557 | Cognitive complexity: 63 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/hooks/useWorkOrderData.ts` | 53 | Cognitive complexity: 26 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 593 | Cognitive complexity: 241 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 833 | Cognitive complexity: 87 (threshold: 15). Nested structures increase weight. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 835 | Cognitive complexity: 62 (threshold: 15). Nested structures increase weight. |
| 🟠 | `api/enhancedApi.ts` | 213 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `components/FeatureGuard.tsx` | 86 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/Navigation.backup.tsx` | 8 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/Navigation.tsx` | 8 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/audit/GlobalAuditContextMenu.tsx` | 35 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/data-display/ColumnVisibilityControl.tsx` | 23 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/forms/HierarchicalAssetPicker.tsx` | 76 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/forms/HierarchicalAssetPicker.tsx` | 173 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/forms/HierarchicalLocationPicker.tsx` | 28 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/forms/SearchableSelect.tsx` | 26 | Cognitive complexity: 43 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/components/ColumnMapper.tsx` | 39 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/components/ScheduleDaySelector.tsx` | 19 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/components/TechnicianManagement.tsx` | 34 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/components/UserDetailsModal.tsx` | 13 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/components/UserScheduleModal.tsx` | 52 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/DiagnosticPage.tsx` | 19 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/ImportManager.tsx` | 17 | Cognitive complexity: 38 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/UserDetailPage.tsx` | 107 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/UserManagement.tsx` | 207 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/UserManagement.tsx` | 321 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 11 | Cognitive complexity: 35 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 136 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 395 | Cognitive complexity: 95 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 422 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 427 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/asset-detail/DetailsTab.tsx` | 11 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/asset-detail/useAssetDetail.ts` | 94 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/AssetsTable.tsx` | 31 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/AssetsTable.tsx` | 157 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/CreateAssetModal.tsx` | 26 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 11 | Cognitive complexity: 41 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 125 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 165 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 247 | Cognitive complexity: 75 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 253 | Cognitive complexity: 54 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/CreateHierarchyForm.tsx` | 32 | Cognitive complexity: 40 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/CreateHierarchyForm.tsx` | 51 | Cognitive complexity: 31 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 32 | Cognitive complexity: 140 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 140 | Cognitive complexity: 29 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 176 | Cognitive complexity: 65 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 193 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/AssetsManagement.tsx` | 160 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 475 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 794 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 830 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 867 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 903 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 951 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/auth/AuthContext.tsx` | 192 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/auth/components/AuthStatusIndicator.tsx` | 9 | Cognitive complexity: 56 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/auth/components/AuthStatusIndicator.tsx` | 24 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/auth/components/AuthStatusIndicator.tsx` | 68 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 240 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 371 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. [ENTRY POINT - elevated severity] |
| 🟠 | `features/downtime/components/AICopilotAnalysis.tsx` | 170 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/AttachmentUploader.tsx` | 25 | Cognitive complexity: 44 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/DigitalTwinViewer.tsx` | 152 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 440 | Cognitive complexity: 83 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 451 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 557 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/MergeEventsModal.tsx` | 40 | Cognitive complexity: 26 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 127 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 305 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 412 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 117 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 280 | Cognitive complexity: 42 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 295 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 543 | Cognitive complexity: 91 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/components/CreateWorksheetModal.tsx` | 53 | Cognitive complexity: 112 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/components/CreateWorksheetModal.tsx` | 143 | Cognitive complexity: 60 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 208 | Cognitive complexity: 82 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/components/FMEAItemsGrid.tsx` | 60 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/components/FMEAItemsGrid.tsx` | 140 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/hooks/useFMEAQueries.ts` | 236 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/hooks/useFMEAQueries.ts` | 242 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 409 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/pages/WorksheetDetailPage.tsx` | 32 | Cognitive complexity: 48 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 18 | Cognitive complexity: 89 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/fmea/types/fmea.enterprise.types.ts` | 477 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/home/components/signup/useSignupForm.ts` | 8 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/home/pages/Dashboard.tsx` | 39 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/home/pages/LandingPage.tsx` | 39 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/AlertsPage.tsx` | 53 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/GatewayFormPage.tsx` | 18 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/GatewaysPage.tsx` | 43 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/IoTDashboardPage.tsx` | 160 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/IoTDashboardPage.tsx` | 166 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/IoTDashboardPage.tsx` | 239 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/SensorFormPage.tsx` | 35 | Cognitive complexity: 34 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/iot/pages/SensorsPage.tsx` | 68 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/meters/pages/MeterDashboardPage.tsx` | 243 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/meters/pages/MeterFormPage.tsx` | 25 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/meters/pages/MetersListPage.tsx` | 57 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/CapacityOverview.tsx` | 121 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/CapacityOverview.tsx` | 302 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/PMCalendarGrid.tsx` | 57 | Cognitive complexity: 87 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/PMCalendarGrid.tsx` | 75 | Cognitive complexity: 60 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/PMCalendarGrid.tsx` | 78 | Cognitive complexity: 50 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/PMCalendarGrid.tsx` | 82 | Cognitive complexity: 39 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/TechnicianSwimlaneCalendar.tsx` | 158 | Cognitive complexity: 56 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/TechnicianSwimlaneCalendar.tsx` | 228 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/ActionRequiredTable.tsx` | 28 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/ScheduleLookahead.tsx` | 41 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/TechnicianCard.tsx` | 29 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/TechnicianDetailModal.tsx` | 36 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/TechnicianGrid.tsx` | 34 | Cognitive complexity: 53 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/TechnicianGrid.tsx` | 68 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/TechnicianRosterTable.tsx` | 39 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/UnassignedWOPanel.tsx` | 31 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 34 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 28 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/pm-dashboard/pm-dashboard.utils.ts` | 68 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/pm-dashboard/pm-dashboard.utils.ts` | 92 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/template-builder/ActivitiesTab.tsx` | 19 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/template-builder/BasicInfoTab.tsx` | 10 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/components/template-builder/template-builder.utils.ts` | 169 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 51 | Cognitive complexity: 259 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 309 | Cognitive complexity: 72 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 369 | Cognitive complexity: 44 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 379 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 430 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useCapacityData.ts` | 42 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useRiskAnalysis.ts` | 36 | Cognitive complexity: 48 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useRiskAnalysis.ts` | 52 | Cognitive complexity: 33 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/hooks/useTechnicianMetrics.ts` | 50 | Cognitive complexity: 51 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/CapacityPage.tsx` | 138 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMAssignTemplate.tsx` | 66 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMCalendarPage.tsx` | 146 | Cognitive complexity: 79 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMCalendarPage.tsx` | 182 | Cognitive complexity: 44 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMCalendarPage.tsx` | 187 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMDashboard.tsx` | 152 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMPrograms.tsx` | 92 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 231 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/purchasing/pages/Requisitions.tsx` | 310 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 53 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/reports/components/executive/exportData.ts` | 7 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/reports/pages/ExecutiveDashboard.tsx` | 54 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 209 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/reports/utils/exportService.ts` | 54 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/scheduled-reports/pages/ScheduledReportFormPage.tsx` | 49 | Cognitive complexity: 38 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/spare-parts/components/SparePartOverview.tsx` | 26 | Cognitive complexity: 36 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 534 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderChecklist.tsx` | 132 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 38 | Cognitive complexity: 45 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderFailureData.tsx` | 21 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderLabor.tsx` | 32 | Cognitive complexity: 54 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderParts.tsx` | 20 | Cognitive complexity: 39 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/WorkOrderPrintView.tsx` | 57 | Cognitive complexity: 28 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/ui/WorkOrderHeader.tsx` | 27 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/ui/WorkOrderTimer.tsx` | 61 | Cognitive complexity: 58 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/components/ui/WorkOrderTimer.tsx` | 67 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/hooks/useWorkOrderEdit.ts` | 15 | Cognitive complexity: 26 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/pages/WorkOrderDetailsPage.tsx` | 37 | Cognitive complexity: 26 (threshold: 15). Nested structures increase weight. |
| 🟠 | `features/work/pages/WorkOrdersListPage.tsx` | 1048 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/TenantFeaturesProvider.tsx` | 82 | Cognitive complexity: 40 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/useWebSocket.ts` | 62 | Cognitive complexity: 61 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/useWebSocket.ts` | 103 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/administration/components/crew-management/useCrewManagement.ts` | 11 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/administration/components/technician-management/TechnicianList.tsx` | 41 | Cognitive complexity: 24 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/administration/components/technician-management/TechnicianList.tsx` | 88 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/administration/components/technician-management/useTechnicianManagement.ts` | 16 | Cognitive complexity: 20 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 82 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 30 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 55 | Cognitive complexity: 17 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 93 | Cognitive complexity: 19 (threshold: 15). Nested structures increase weight. |
| 🟡 | `features/fmea/pages/worksheet-detail/worksheet-detail.utils.ts` | 49 | Cognitive complexity: 16 (threshold: 15). Nested structures increase weight. |
| 🟡 | `hooks/TenantFeaturesProvider.tsx` | 92 | Cognitive complexity: 23 (threshold: 15). Nested structures increase weight. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `components/work-orders/TaskList.tsx` | 96 | Cognitive complexity: 124 (threshold: 15). Nested structures increase weight. |
| 🔴 | `components/work-orders/TaskList.tsx` | 362 | Cognitive complexity: 35 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/SyncStatusIndicator.tsx` | 22 | Cognitive complexity: 64 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/SyncStatusIndicator.tsx` | 57 | Cognitive complexity: 22 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/settings/StepLeaderboard.tsx` | 87 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/smms/GradientCard.tsx` | 27 | Cognitive complexity: 27 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/ui/SlideAction.tsx` | 35 | Cognitive complexity: 32 (threshold: 15). Nested structures increase weight. |
| 🟠 | `components/work-orders/TaskList.tsx` | 185 | Cognitive complexity: 25 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/useHealthData.ts` | 61 | Cognitive complexity: 77 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/useHealthData.ts` | 177 | Cognitive complexity: 18 (threshold: 15). Nested structures increase weight. |
| 🟠 | `hooks/useHealthData.ts` | 279 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |
| 🟠 | `store/authStore.ts` | 56 | Cognitive complexity: 30 (threshold: 15). Nested structures increase weight. |
| 🟠 | `store/authStore.ts` | 78 | Cognitive complexity: 21 (threshold: 15). Nested structures increase weight. |


---

<a id="other"></a>

## OTHER

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `Dashboard.tsx` | 1 | File exceeds 500 lines (610 lines). Consider modularization. |
| 🟠 | `Dashboard.tsx` | 93 | Component "Dashboard" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟡 | `AuthContext.tsx` | 43 | Async operation without error handling. Add try/catch or .catch(). |
| 🟡 | `AuthContext.tsx` | 52 | Async operation without error handling. Add try/catch or .catch(). |
| 🟡 | `LoginPage.tsx` | 21 | Async operation without error handling. Add try/catch or .catch(). |
| 🟡 | `api.ts` | 25 | Async operation without error handling. Add try/catch or .catch(). |
| 🟡 | `api.ts` | 32 | Async operation without error handling. Add try/catch or .catch(). |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `main.py` | 1 | File exceeds 500 lines (1464 lines). Consider modularization. |
| 🔴 | `models/core.py` | 1 | File exceeds 500 lines (517 lines). Consider modularization. |
| 🔴 | `models/spare_parts.py` | 1 | File exceeds 500 lines (615 lines). Consider modularization. |
| 🔴 | `routes/admin.py` | 1 | File exceeds 500 lines (1079 lines). Consider modularization. |
| 🔴 | `routes/admin.py` | 109 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 180 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 270 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 586 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 655 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 865 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/admin.py` | 993 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/ai_routes.py` | 1 | File exceeds 500 lines (655 lines). Consider modularization. |
| 🔴 | `routes/analytics.py` | 1 | File exceeds 500 lines (599 lines). Consider modularization. |
| 🔴 | `routes/audit.py` | 1 | File exceeds 500 lines (599 lines). Consider modularization. |
| 🔴 | `routes/downtime.py` | 1 | File exceeds 500 lines (1554 lines). Consider modularization. |
| 🔴 | `routes/downtime.py` | 533 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/downtime.py` | 771 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/material_import.py` | 1 | File exceeds 500 lines (594 lines). Consider modularization. |
| 🔴 | `routes/oem.py` | 1 | File exceeds 500 lines (1157 lines). Consider modularization. |
| 🔴 | `routes/requisitions.py` | 1 | File exceeds 500 lines (887 lines). Consider modularization. |
| 🔴 | `routes/roles.py` | 1 | File exceeds 500 lines (1349 lines). Consider modularization. |
| 🔴 | `routes/signup.py` | 1 | File exceeds 500 lines (1002 lines). Consider modularization. |
| 🔴 | `routes/spare_parts.py` | 1 | File exceeds 500 lines (1197 lines). Consider modularization. |
| 🔴 | `routes/template_generator.py` | 1 | File exceeds 500 lines (966 lines). Consider modularization. |
| 🔴 | `routes/user_import.py` | 69 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `routes/work_orders.py` | 1 | File exceeds 500 lines (1349 lines). Consider modularization. |
| 🔴 | `schemas/core_assets.py` | 1 | File exceeds 500 lines (982 lines). Consider modularization. |
| 🔴 | `services/ai_chat_service.py` | 1 | File exceeds 500 lines (1710 lines). Consider modularization. |
| 🔴 | `services/ai_chat_service.py` | 137 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `services/ai_manual_extractor.py` | 1 | File exceeds 500 lines (818 lines). Consider modularization. |
| 🔴 | `services/role_service.py` | 1 | File exceeds 500 lines (592 lines). Consider modularization. |
| 🟠 | `auth_utils.py` | 219 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `crud/pm_templates.py` | 1 | File exceeds 500 lines (737 lines). Consider modularization. |
| 🟠 | `middleware/permission_middleware.py` | 66 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `models/core.py` | 454 | Table name "audit_log" is not pluralized. Use plural form (e.g., "audit_logs" or "audit_logs") for consistency. |
| 🟠 | `models/downtime.py` | 1 | File exceeds 500 lines (707 lines). Consider modularization. |
| 🟠 | `models/downtime.py` | 406 | Table name "downtime_review_queue" is not pluralized. Use plural form (e.g., "downtime_review_queues" or "downtime_review_queues") for consistency. |
| 🟠 | `models/iso14224.py` | 187 | Table name "systems_iso" is not pluralized. Use plural form (e.g., "systems_isos" or "systems_isos") for consistency. |
| 🟠 | `models/iso14224.py` | 240 | Table name "components_iso" is not pluralized. Use plural form (e.g., "components_isos" or "components_isos") for consistency. |
| 🟠 | `models/iso14224.py` | 318 | Table name "parts_iso" is not pluralized. Use plural form (e.g., "parts_isos" or "parts_isos") for consistency. |
| 🟠 | `models/iso14224.py` | 360 | Table name "component_failure_history" is not pluralized. Use plural form (e.g., "component_failure_historys" or "component_failure_histories") for consistency. |
| 🟠 | `models/pm_system.py` | 268 | Table name "pm_completion_history" is not pluralized. Use plural form (e.g., "pm_completion_historys" or "pm_completion_histories") for consistency. |
| 🟠 | `models/roles.py` | 164 | Table name "department_access" is not pluralized. Use plural form (e.g., "department_accesss" or "department_accesses") for consistency. |
| 🟠 | `models/roles.py` | 179 | Table name "location_access" is not pluralized. Use plural form (e.g., "location_accesss" or "location_accesses") for consistency. |
| 🟠 | `models/technicians.py` | 221 | Table name "technician_availability" is not pluralized. Use plural form (e.g., "technician_availabilitys" or "technician_availabilities") for consistency. |
| 🟠 | `models/work_order.py` | 73 | Table name "work_order" is not pluralized. Use plural form (e.g., "work_orders" or "work_orders") for consistency. |
| 🟠 | `models/work_order.py` | 73 | Legacy table name "work_order" detected. Standardize to "work_orders" across all layers (SQL, Python, TypeScript). |
| 🟠 | `models/work_order_comment.py` | 40 | Table name "work_order_comment" is not pluralized. Use plural form (e.g., "work_order_comments" or "work_order_comments") for consistency. |
| 🟠 | `models/workorder.py` | 30 | Legacy table name "work_order" detected. Standardize to "work_orders" across all layers (SQL, Python, TypeScript). |
| 🟠 | `routes/ai_features.py` | 1 | File exceeds 500 lines (619 lines). Consider modularization. |
| 🟠 | `routes/approval_workflow.py` | 1 | File exceeds 500 lines (514 lines). Consider modularization. |
| 🟠 | `routes/asset_import.py` | 1 | File exceeds 500 lines (1070 lines). Consider modularization. |
| 🟠 | `routes/assets.py` | 1 | File exceeds 500 lines (506 lines). Consider modularization. |
| 🟠 | `routes/billing.py` | 1 | File exceeds 500 lines (719 lines). Consider modularization. |
| 🟠 | `routes/crews.py` | 1 | File exceeds 500 lines (625 lines). Consider modularization. |
| 🟠 | `routes/cycle_counting.py` | 1 | File exceeds 500 lines (1085 lines). Consider modularization. |
| 🟠 | `routes/fmea.py` | 1 | File exceeds 500 lines (987 lines). Consider modularization. |
| 🟠 | `routes/import_manager.py` | 16 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `routes/iot_integration.py` | 1 | File exceeds 500 lines (1050 lines). Consider modularization. |
| 🟠 | `routes/iso14224.py` | 1 | File exceeds 500 lines (763 lines). Consider modularization. |
| 🟠 | `routes/meter_tracking.py` | 1 | File exceeds 500 lines (1004 lines). Consider modularization. |
| 🟠 | `routes/mfa.py` | 1 | File exceeds 500 lines (510 lines). Consider modularization. |
| 🟠 | `routes/pm_schedules.py` | 1 | File exceeds 500 lines (635 lines). Consider modularization. |
| 🟠 | `routes/qr_scanner.py` | 147 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `routes/scheduled_reports.py` | 1 | File exceeds 500 lines (710 lines). Consider modularization. |
| 🟠 | `routes/session.py` | 77 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `routes/session.py` | 101 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `routes/technicians.py` | 1 | File exceeds 500 lines (731 lines). Consider modularization. |
| 🟠 | `schemas/downtime.py` | 1 | File exceeds 500 lines (953 lines). Consider modularization. |
| 🟠 | `schemas/fmea.py` | 1 | File exceeds 500 lines (549 lines). Consider modularization. |
| 🟠 | `schemas/iso14224.py` | 1 | File exceeds 500 lines (641 lines). Consider modularization. |
| 🟠 | `services/ai_service.py` | 1 | File exceeds 500 lines (705 lines). Consider modularization. |
| 🟠 | `services/audit_service.py` | 1 | File exceeds 500 lines (570 lines). Consider modularization. |
| 🟠 | `services/aws_ses_service_backup.py` | 1 | File exceeds 500 lines (545 lines). Consider modularization. |
| 🟠 | `services/comprehensive_kpi_service.py` | 1 | File exceeds 500 lines (742 lines). Consider modularization. |
| 🟠 | `services/depreciation_service.py` | 1 | File exceeds 500 lines (688 lines). Consider modularization. |
| 🟠 | `services/fmea_service.py` | 1 | File exceeds 500 lines (924 lines). Consider modularization. |
| 🟠 | `services/iso14224_service.py` | 1 | File exceeds 500 lines (884 lines). Consider modularization. |
| 🟠 | `services/pii_service.py` | 1 | File exceeds 500 lines (508 lines). Consider modularization. |
| 🟠 | `services/pm_auto_wo_generator.py` | 1 | File exceeds 500 lines (554 lines). Consider modularization. |
| 🟠 | `services/report_scheduler.py` | 278 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `services/reports_service.py` | 1 | File exceeds 500 lines (907 lines). Consider modularization. |
| 🟡 | `models/asset_safety_template.py` | 34 | Table name "asset_safety_template" is not pluralized. Use plural form (e.g., "asset_safety_templates" or "asset_safety_templates") for consistency. |
| 🟡 | `models/audit.py` | 28 | Table name "maintenance_audit_log" is not pluralized. Use plural form (e.g., "maintenance_audit_logs" or "maintenance_audit_logs") for consistency. |
| 🟡 | `models/mfa.py` | 21 | Table name "user_mfa" is not pluralized. Use plural form (e.g., "user_mfas" or "user_mfas") for consistency. |
| 🟡 | `models/tenant.py` | 26 | Table name "tenant_config" is not pluralized. Use plural form (e.g., "tenant_configs" or "tenant_configs") for consistency. |
| 🟡 | `models/work_order_labor.py` | 29 | Table name "work_order_labor" is not pluralized. Use plural form (e.g., "work_order_labors" or "work_order_labors") for consistency. |
| 🟡 | `models/work_order_material.py` | 29 | Table name "work_order_material" is not pluralized. Use plural form (e.g., "work_order_materials" or "work_order_materials") for consistency. |
| 🟡 | `models/work_order_measurement.py` | 29 | Table name "work_order_measurement" is not pluralized. Use plural form (e.g., "work_order_measurements" or "work_order_measurements") for consistency. |
| 🟡 | `models/work_order_safety.py` | 29 | Table name "work_order_safety" is not pluralized. Use plural form (e.g., "work_order_safetys" or "work_order_safeties") for consistency. |
| 🟡 | `models/work_order_task.py` | 28 | Table name "work_order_task" is not pluralized. Use plural form (e.g., "work_order_tasks" or "work_order_tasks") for consistency. |
| 🟡 | `models/workorder.py` | 30 | Table name "work_order" is not pluralized. Use plural form (e.g., "work_orders" or "work_orders") for consistency. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `api/smmsApi.ts` | 1 | File exceeds 500 lines (807 lines). Consider modularization. |
| 🔴 | `features/administration/pages/BillingSettings.tsx` | 100 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 75 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 1 | File exceeds 500 lines (1028 lines). Consider modularization. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 325 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 339 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 353 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 1 | File exceeds 500 lines (583 lines). Consider modularization. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 1 | File exceeds 500 lines (709 lines). Consider modularization. |
| 🔴 | `features/ai-chat/GlobalAIChat.tsx` | 145 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 1 | File exceeds 500 lines (553 lines). Consider modularization. |
| 🔴 | `features/assets/components/AssetSafetyTemplate.tsx` | 1 | File exceeds 500 lines (611 lines). Consider modularization. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 1 | File exceeds 500 lines (626 lines). Consider modularization. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 1 | File exceeds 500 lines (1030 lines). Consider modularization. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1 | File exceeds 500 lines (1540 lines). Consider modularization. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 1 | File exceeds 500 lines (569 lines). Consider modularization. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 1 | File exceeds 500 lines (505 lines). Consider modularization. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 1 | File exceeds 500 lines (542 lines). Consider modularization. |
| 🔴 | `features/auth/AuthContext.tsx` | 216 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/auth/AuthContext.tsx` | 243 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/auth/AuthContext.tsx` | 256 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/auth/AuthContext.tsx` | 275 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/downtime/components/VoiceCommandOverlay.tsx` | 1 | File exceeds 500 lines (512 lines). Consider modularization. |
| 🔴 | `features/downtime/hooks/useDowntimeQueries.ts` | 1 | File exceeds 500 lines (552 lines). Consider modularization. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1 | File exceeds 500 lines (1978 lines). Consider modularization. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 1 | File exceeds 500 lines (910 lines). Consider modularization. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 357 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 1 | File exceeds 500 lines (991 lines). Consider modularization. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 558 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/fmea/hooks/useFMEAQueries.ts` | 1 | File exceeds 500 lines (562 lines). Consider modularization. |
| 🔴 | `features/fmea/pages/FMEADashboard.tsx` | 1 | File exceeds 500 lines (1031 lines). Consider modularization. |
| 🔴 | `features/home/pages/LandingPage.tsx` | 1 | File exceeds 500 lines (658 lines). Consider modularization. |
| 🔴 | `features/planning/components/CapacityOverview.tsx` | 1 | File exceeds 500 lines (617 lines). Consider modularization. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 1 | File exceeds 500 lines (874 lines). Consider modularization. |
| 🔴 | `features/planning/components/TechnicianRow.tsx` | 1 | File exceeds 500 lines (516 lines). Consider modularization. |
| 🔴 | `features/planning/pages/AIChat.tsx` | 133 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 1 | File exceeds 500 lines (1576 lines). Consider modularization. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 185 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 196 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/planning/pages/PMPrograms.tsx` | 1 | File exceeds 500 lines (558 lines). Consider modularization. |
| 🔴 | `features/planning/pages/PMTemplateBuilder.tsx` | 1 | File exceeds 500 lines (776 lines). Consider modularization. |
| 🔴 | `features/planning/pages/PMTemplateBuilder.tsx` | 95 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 1 | File exceeds 500 lines (709 lines). Consider modularization. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1 | File exceeds 500 lines (1286 lines). Consider modularization. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 1 | File exceeds 500 lines (622 lines). Consider modularization. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 1 | File exceeds 500 lines (1298 lines). Consider modularization. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 1 | File exceeds 500 lines (557 lines). Consider modularization. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 97 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 110 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 135 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/work/components/WorkOrderSafety.tsx` | 60 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 1 | File exceeds 500 lines (838 lines). Consider modularization. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 1 | File exceeds 500 lines (1130 lines). Consider modularization. |
| 🔴 | `features/work/hooks/useWorkOrderData.ts` | 79 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1 | File exceeds 500 lines (1535 lines). Consider modularization. |
| 🔴 | `hooks/useDataQueries.ts` | 1 | File exceeds 500 lines (550 lines). Consider modularization. |
| 🔴 | `hooks/useISO14224.ts` | 1 | File exceeds 500 lines (859 lines). Consider modularization. |
| 🟠 | `api/enhancedApi.ts` | 1 | File exceeds 500 lines (656 lines). Consider modularization. |
| 🟠 | `api/modules/workOrders.api.ts` | 148 | TypeScript type "WorkOrderComment" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `api/modules/workOrders.api.ts` | 159 | TypeScript type "WorkOrderCommentListResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `api/smmsApi.ts` | 766 | TypeScript type "WorkOrderComment" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `api/smmsApi.ts` | 777 | TypeScript type "WorkOrderCommentListResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `components/audit/GlobalAuditContextMenu.tsx` | 100 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `components/data-display/ColumnVisibilityControl.tsx` | 1 | File exceeds 500 lines (514 lines). Consider modularization. |
| 🟠 | `components/forms/HierarchicalAssetPicker.tsx` | 200 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `components/forms/HierarchicalAssetPicker.tsx` | 300 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `components/forms/HierarchicalLocationPicker.tsx` | 54 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `components/forms/HierarchicalLocationPicker.tsx` | 84 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `constants/index.ts` | 23 | TypeScript type "WorkOrderStatusType" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `constants/index.ts` | 49 | TypeScript type "WorkOrderTypeType" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `constants/index.ts` | 61 | TypeScript type "WorkOrderPriorityType" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/administration/components/technician-management/TechnicianForm.tsx` | 1 | File exceeds 500 lines (538 lines). Consider modularization. |
| 🟠 | `features/administration/pages/ImportManager.tsx` | 29 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/administration/pages/RolesManagement.tsx` | 30 | Component "RolesManagementPage" has 10 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/administration/pages/SuperAdminDashboard.tsx` | 60 | Component "useAuth" has 10 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/administration/pages/SuperAdminDashboard.tsx` | 301 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/administration/pages/UserManagement.tsx` | 82 | Component "UserManagement" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 34 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/approvals/pages/ApprovalDashboardPage.tsx` | 1 | File exceeds 500 lines (569 lines). Consider modularization. |
| 🟠 | `features/assets/components/AssetSafetyTemplate.tsx` | 77 | Component "AssetSafetyTemplate" has 13 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 1 | File exceeds 500 lines (1000 lines). Consider modularization. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 395 | Component "FloorPlanDigitalTwin" has 11 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 395 | Component "FloorPlanDigitalTwin" uses 23 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/assets/pages/AssetsManagement.tsx` | 38 | Component "useNavigate" has 12 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/assets/pages/AssetsManagement.tsx` | 38 | Component "useNavigate" uses 16 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 267 | Component "useQueryClient" uses 16 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/assets/pages/OEMDetail.tsx` | 20 | Component "useParams" has 9 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/assets/pages/OEMList.tsx` | 34 | Component "useNavigate" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/assets/pages/QRScanner.tsx` | 60 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/auth/AuthContext.tsx` | 287 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 1 | File exceeds 500 lines (926 lines). Consider modularization. |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 1 | File exceeds 500 lines (571 lines). Consider modularization. |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 395 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/downtime/api/downtimeApi.ts` | 420 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/downtime/components/DigitalTwinViewer.tsx` | 1 | File exceeds 500 lines (541 lines). Consider modularization. |
| 🟠 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 1 | File exceeds 500 lines (707 lines). Consider modularization. |
| 🟠 | `features/downtime/components/VoiceCommandOverlay.tsx` | 104 | Component "VoiceCommandOverlay" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 1 | File exceeds 500 lines (679 lines). Consider modularization. |
| 🟠 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1434 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1441 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 130 | Component "DowntimeEventFormPage" has 9 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 130 | Component "DowntimeEventFormPage" uses 18 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1 | File exceeds 500 lines (1263 lines). Consider modularization. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 543 | Component "DowntimeEventsPage" has 15 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 543 | Component "DowntimeEventsPage" uses 18 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 686 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 510 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/fmea/components/CreateWorksheetModal.tsx` | 1 | File exceeds 500 lines (799 lines). Consider modularization. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 1 | File exceeds 500 lines (1358 lines). Consider modularization. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 208 | Component "EnhancedFailureModeForm" has 9 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 208 | Component "EnhancedFailureModeForm" uses 16 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 420 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/fmea/components/FMEAItemsGrid.tsx` | 1 | File exceeds 500 lines (516 lines). Consider modularization. |
| 🟠 | `features/fmea/pages/WorksheetDetailPage.tsx` | 91 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/pages/WorksheetDetailPage.tsx` | 270 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/fmea/pages/WorksheetDetailPage.tsx` | 283 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 136 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 146 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 176 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 186 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 237 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/fmea/types/fmea.enterprise.types.ts` | 1 | File exceeds 500 lines (730 lines). Consider modularization. |
| 🟠 | `features/home/components/dashboard/dashboard.types.ts` | 57 | TypeScript type "PriorityWorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/iot/pages/IoTDashboardPage.tsx` | 1 | File exceeds 500 lines (552 lines). Consider modularization. |
| 🟠 | `features/meters/pages/MeterDashboardPage.tsx` | 1 | File exceeds 500 lines (575 lines). Consider modularization. |
| 🟠 | `features/planning/components/CapacityOverview.tsx` | 79 | Component "CapacityOverview" has 9 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/planning/components/CapacityOverview.tsx` | 79 | Component "CapacityOverview" uses 16 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 25 | TypeScript type "WorkOrderAssignModalProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 82 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/planning/hooks/useCapacityComputations.ts` | 1 | File exceeds 500 lines (527 lines). Consider modularization. |
| 🟠 | `features/planning/pages/CapacityLivePage.tsx` | 66 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/pages/PMCalendarPage.tsx` | 1 | File exceeds 500 lines (667 lines). Consider modularization. |
| 🟠 | `features/planning/pages/PMDashboard.tsx` | 45 | Component "useNavigate" has 14 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/planning/pages/PMDashboard.tsx` | 45 | Component "useNavigate" uses 17 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/planning/pages/PMPrograms.tsx` | 92 | Component "PMPrograms" has 9 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/planning/pages/PMTemplateBuilder.tsx` | 23 | Component "useNavigate" has 10 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/planning/types/capacity.types.ts` | 47 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/types/capacity.types.ts` | 62 | TypeScript type "WorkOrderPriority" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/types/capacity.types.ts` | 63 | TypeScript type "WorkOrderStatus" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/types/capacity.types.ts` | 136 | TypeScript type "WorkOrderAssignment" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/planning/types/capacity.types.ts` | 148 | TypeScript type "WorkOrdersResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/purchasing/pages/Requisitions.tsx` | 63 | Component "Requisitions" has 13 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 1 | File exceeds 500 lines (706 lines). Consider modularization. |
| 🟠 | `features/reports/pages/ExecutiveDashboard.tsx` | 75 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 1 | File exceeds 500 lines (1225 lines). Consider modularization. |
| 🟠 | `features/reports/utils/exportService.ts` | 259 | TypeScript type "WorkOrderExportData" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/reports/utils/kpiConfig.ts` | 1 | File exceeds 500 lines (523 lines). Consider modularization. |
| 🟠 | `features/scheduled-reports/pages/ScheduledReportsDashboardPage.tsx` | 1 | File exceeds 500 lines (578 lines). Consider modularization. |
| 🟠 | `features/spare-parts/components/SparePartOverview.tsx` | 55 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/spare-parts/pages/SparePartDetailPage.tsx` | 62 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 100 | Component "useNavigate" has 14 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 100 | Component "useNavigate" uses 17 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/work/components/WorkOrderBasicDetails.tsx` | 6 | TypeScript type "WorkOrderEditFormData" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderBasicDetails.tsx` | 15 | TypeScript type "WorkOrderBasicDetailsProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderChecklist.tsx` | 8 | TypeScript type "WorkOrderChecklistProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 22 | TypeScript type "WorkOrderCloseoutProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 38 | Component "useState" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 67 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 102 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 111 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderCloseout.tsx` | 116 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderFailureData.tsx` | 16 | TypeScript type "WorkOrderFailureDataProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderLabor.tsx` | 1 | File exceeds 500 lines (573 lines). Consider modularization. |
| 🟠 | `features/work/components/WorkOrderLabor.tsx` | 24 | TypeScript type "WorkOrderLaborProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderLabor.tsx` | 173 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderOverview.tsx` | 32 | TypeScript type "WorkOrderOverviewProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderOverview.tsx` | 38 | Component "useState" has 8 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/work/components/WorkOrderParts.tsx` | 12 | TypeScript type "WorkOrderPartsProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderParts.tsx` | 43 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderParts.tsx` | 62 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderParts.tsx` | 74 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderPrintView.tsx` | 24 | TypeScript type "WorkOrderPrintViewProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderSafety.tsx` | 20 | TypeScript type "WorkOrderSafetyProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderSafety.tsx` | 77 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderSafety.tsx` | 84 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderSafety.tsx` | 91 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/components/WorkOrderTabs.tsx` | 7 | TypeScript type "WorkOrderTabsProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 28 | TypeScript type "WorkOrderTasksProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/WorkOrderTasks.tsx` | 36 | TypeScript type "WorkOrderTasksProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/ui/WorkOrderHeader.tsx` | 13 | TypeScript type "WorkOrderHeaderProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/components/ui/WorkOrderTimer.tsx` | 12 | TypeScript type "WorkOrderTimerProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrder.ts` | 23 | TypeScript type "WorkOrderState" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrder.ts` | 35 | TypeScript type "WorkOrderAction" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrder.ts` | 99 | TypeScript type "UseWorkOrderDataReturn" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrderData.ts` | 13 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrderData.ts` | 40 | TypeScript type "UseWorkOrderDataReturn" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/hooks/useWorkOrderEdit.ts` | 4 | TypeScript type "WorkOrderEditFields" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/pages/WorkOrderDetailsPage.tsx` | 67 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/pages/WorkOrderDetailsPage.tsx` | 81 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/pages/WorkOrderDetailsPage.tsx` | 85 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/pages/WorkOrderDetailsPage.tsx` | 89 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `features/work/pages/WorkOrdersListPage.tsx` | 593 | Component "useNavigate" has 18 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `features/work/pages/WorkOrdersListPage.tsx` | 593 | Component "useNavigate" uses 26 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `features/work/types/work.types.ts` | 44 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 104 | TypeScript type "WorkOrderTask" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 140 | TypeScript type "WorkOrderLabor" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 163 | TypeScript type "WorkOrderMaterial" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 187 | TypeScript type "WorkOrderFailureData" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 247 | TypeScript type "WorkOrderSafety" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 294 | TypeScript type "WorkOrderSafetyAcknowledgment" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 308 | TypeScript type "WorkOrderMeasurement" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 333 | TypeScript type "WorkOrderFormData" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 371 | TypeScript type "WorkOrderFilters" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `features/work/types/work.types.ts` | 405 | TypeScript type "WorkOrderListResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `hooks/TenantFeaturesProvider.tsx` | 67 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `hooks/useDataQueries.ts` | 115 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `hooks/useDataQueries.ts` | 133 | TypeScript type "WorkOrdersListResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `hooks/useDataQueries.ts` | 140 | TypeScript type "WorkOrdersParams" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `hooks/useWebSocket.ts` | 159 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `utils/offlineSync.tsx` | 259 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟡 | `features/administration/pages/core-enterprise/core-enterprise.utils.ts` | 15 | Async operation without error handling. Add try/catch or .catch(). |
| 🟡 | `features/reports/types/dashboard.types.ts` | 34 | TypeScript type "WorkOrderAnalytics" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟡 | `features/work/components/ui/WorkOrderTabs.tsx` | 34 | TypeScript type "WorkOrderTabsProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟡 | `features/work/components/ui/WorkOrderTechnicianModeToggle.tsx` | 9 | TypeScript type "WorkOrderTechnicianModeToggleProps" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟡 | `hooks/TenantFeaturesProvider.tsx` | 184 | Async operation without error handling. Add try/catch or .catch(). |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `components/work-orders/TaskList.tsx` | 1 | File exceeds 500 lines (953 lines). Consider modularization. |
| 🔴 | `lib/syncService.ts` | 1 | File exceeds 500 lines (562 lines). Consider modularization. |
| 🟠 | `auth/permissions.ts` | 181 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 189 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 197 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 207 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 216 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 220 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 226 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 230 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 234 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 239 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 244 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 248 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 252 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `auth/permissions.ts` | 269 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `components/work-orders/TaskList.tsx` | 96 | Component "TaskList" has 10 useState calls. Consider using useReducer or splitting into smaller components. Max recommended: 7. |
| 🟠 | `components/work-orders/TaskList.tsx` | 96 | Component "TaskList" uses 21 React hooks total. Extract logic into custom hooks or split the component. |
| 🟠 | `hooks/useHealthData.ts` | 94 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `hooks/useHealthData.ts` | 146 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `hooks/useHealthData.ts` | 256 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `hooks/useHealthData.ts` | 263 | Async operation without error handling. Add try/catch or .catch(). |
| 🟠 | `hooks/useOfflineSync.ts` | 112 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `lib/offlineDatabase.ts` | 39 | TypeScript type "OfflineWorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `store/authStore.ts` | 90 | Silent catch block detected. Errors are swallowed without proper handling. |
| 🟠 | `types/workOrder.ts` | 55 | TypeScript type "WorkOrderTask" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 81 | TypeScript type "WorkOrderLabor" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 96 | TypeScript type "WorkOrderMaterial" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 111 | TypeScript type "WorkOrderFailureData" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 153 | TypeScript type "WorkOrderSafety" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 182 | TypeScript type "WorkOrderMeasurement" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 200 | TypeScript type "WorkOrder" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |
| 🟠 | `types/workOrder.ts` | 269 | TypeScript type "WorkOrderListResponse" uses legacy term "workorder". Consider standardizing to "Workorders" to match database schema. |


---

