# ARCHITECTURAL Debt Report

**Generated:** 2026-01-03 11:23 | **Total:** 424 items

## 📊 Summary

| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |
|:--------|------:|--------:|--------:|-------:|-------:|
| [LONG_FUNCTION](#long-function) | 302 | 214 | 88 | 0 | 0 |
| [TIGHT_COUPLING](#tight-coupling) | 47 | 0 | 44 | 3 | 0 |
| [SCHEMA_DEBT](#schema-debt) | 40 | 4 | 36 | 0 | 0 |
| [OTHER](#other) | 33 | 0 | 25 | 8 | 0 |
| [GOD_FILE](#god-file) | 1 | 1 | 0 | 0 | 0 |
| [LAYERING_VIOLATION](#layering-violation) | 1 | 0 | 1 | 0 | 0 |

---

<a id="long-function"></a>

## LONG_FUNCTION

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `Dashboard.tsx` | 93 | Function has 517 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🟠 | `LoginPage.tsx` | 9 | Function has 117 lines. Should be < 100 lines. |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `middleware/tenant_context.py` | 59 | Function has 111 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `middleware/tenant_security.py` | 72 | Function has 107 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `middleware/token_refresh.py` | 165 | Function has 132 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/admin.py` | 944 | Function has 134 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/ai_features.py` | 160 | Function has 121 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/ai_features.py` | 284 | Function has 166 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/ai_routes.py` | 469 | Function has 184 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/analytics.py` | 242 | Function has 192 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 431 | Function has 124 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 557 | Function has 135 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 760 | Function has 152 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/asset_import.py` | 915 | Function has 155 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/cycle_counting.py` | 557 | Function has 120 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/downtime.py` | 654 | Function has 149 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/material_import.py` | 56 | Function has 126 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/material_import.py` | 395 | Function has 199 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/meter_tracking.py` | 590 | Function has 153 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 118 | Function has 141 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/oem.py` | 396 | Function has 155 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/pm_templates.py` | 324 | Function has 126 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/roles.py` | 602 | Function has 124 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/scheduled_reports.py` | 525 | Function has 132 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/session.py` | 47 | Function has 187 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/signup.py` | 182 | Function has 329 lines. Should be < 100 lines (CRITICAL threshold: 200). [ENTRY POINT - elevated severity] |
| 🔴 | `routes/signup.py` | 606 | Function has 195 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/technicians.py` | 251 | Function has 118 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/template_generator.py` | 40 | Function has 156 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/template_generator.py` | 331 | Function has 242 lines. Should be < 100 lines (CRITICAL threshold: 200). [ENTRY POINT - elevated severity] |
| 🔴 | `routes/template_generator.py` | 576 | Function has 207 lines. Should be < 100 lines (CRITICAL threshold: 200). [ENTRY POINT - elevated severity] |
| 🔴 | `routes/template_generator.py` | 824 | Function has 142 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/webhooks.py` | 56 | Function has 131 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 89 | Function has 124 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 364 | Function has 136 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `routes/work_orders.py` | 1089 | Function has 140 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `services/ai_chat_service.py` | 771 | Function has 363 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `services/ai_chat_service.py` | 1266 | Function has 138 lines. Should be < 100 lines. |
| 🔴 | `services/ai_manual_extractor.py` | 406 | Function has 187 lines. Should be < 100 lines. |
| 🔴 | `services/downtime_service.py` | 1585 | Function has 128 lines. Should be < 100 lines. |
| 🔴 | `services/downtime_service.py` | 1714 | Function has 146 lines. Should be < 100 lines. |
| 🟠 | `services/aws_ses_service_backup.py` | 107 | Function has 176 lines. Should be < 100 lines. |
| 🟠 | `services/fmea_service.py` | 763 | Function has 161 lines. Should be < 100 lines. |
| 🟠 | `services/pm_auto_wo_generator.py` | 160 | Function has 185 lines. Should be < 100 lines. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `api/smmsApi.ts` | 15 | Function has 126 lines. Should be < 100 lines. [ENTRY POINT - elevated severity] |
| 🔴 | `components/Navigation.backup.tsx` | 8 | Function has 320 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/Navigation.tsx` | 8 | Function has 337 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/TrialBanner.tsx` | 36 | Function has 140 lines. Should be < 100 lines. |
| 🔴 | `components/TrialBanner.tsx` | 187 | Function has 122 lines. Should be < 100 lines. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 95 | Function has 315 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/data-display/ColumnVisibilityControl.tsx` | 23 | Function has 489 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 173 | Function has 263 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/forms/SearchableSelect.tsx` | 26 | Function has 236 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/ColumnMapper.tsx` | 39 | Function has 285 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 50 | Function has 305 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 143 | Function has 207 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/TechnicianManagement.tsx` | 34 | Function has 168 lines. Should be < 100 lines. |
| 🔴 | `features/administration/components/TenantManagementModals.tsx` | 29 | Function has 120 lines. Should be < 100 lines. |
| 🔴 | `features/administration/components/TenantManagementModals.tsx` | 153 | Function has 164 lines. Should be < 100 lines. |
| 🔴 | `features/administration/components/UserScheduleModal.tsx` | 26 | Function has 312 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/crew-management/useCrewManagement.ts` | 11 | Function has 222 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 46 | Function has 490 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/components/technician-management/TechnicianList.tsx` | 41 | Function has 238 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/BillingSettings.tsx` | 66 | Function has 351 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/CoreEnterprise.tsx` | 36 | Function has 275 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/DiagnosticPage.tsx` | 19 | Function has 301 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/ImportManager.tsx` | 17 | Function has 396 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 30 | Function has 464 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 60 | Function has 966 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 594 | Function has 110 lines. Should be < 100 lines. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 707 | Function has 163 lines. Should be < 100 lines. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 717 | Function has 151 lines. Should be < 100 lines. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 72 | Function has 511 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 82 | Function has 627 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 321 | Function has 111 lines. Should be < 100 lines. |
| 🔴 | `features/administration/pages/core-enterprise/OEMDocumentUpload.tsx` | 29 | Function has 201 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/ai-chat/GlobalAIChat.tsx` | 53 | Function has 355 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/approvals/pages/ApprovalDashboardPage.tsx` | 287 | Function has 282 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 99 | Function has 452 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/AIDataSubTabs.tsx` | 101 | Function has 372 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/AssetSafetyTemplate.tsx` | 77 | Function has 534 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 178 | Function has 212 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 395 | Function has 605 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 131 | Function has 475 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 206 | Function has 136 lines. Should be < 100 lines. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 11 | Function has 311 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/assets-management/CreateAssetModal.tsx` | 26 | Function has 443 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 32 | Function has 262 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 51 | Function has 167 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 249 | Function has 781 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/AssetsManagement.tsx` | 38 | Function has 304 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 107 | Function has 118 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 267 | Function has 1099 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 455 | Function has 104 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 761 | Function has 439 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 794 | Function has 403 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 830 | Function has 364 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 867 | Function has 324 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 903 | Function has 285 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 951 | Function has 234 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1043 | Function has 139 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1369 | Function has 169 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 20 | Function has 547 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/OEMList.tsx` | 34 | Function has 469 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/assets/pages/OEMList.tsx` | 319 | Function has 130 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 329 | Function has 118 lines. Should be < 100 lines. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 8 | Function has 532 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/auth/AuthContext.tsx` | 32 | Function has 276 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/auth/components/AuthStatusIndicator.tsx` | 9 | Function has 237 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 633 | Function has 293 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/AICopilotAnalysis.tsx` | 170 | Function has 231 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/AttachmentUploader.tsx` | 25 | Function has 244 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 152 | Function has 389 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 440 | Function has 267 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 40 | Function has 269 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/SplitEventModal.tsx` | 46 | Function has 312 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/TelemetryReplay.tsx` | 127 | Function has 266 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/components/VoiceCommandOverlay.tsx` | 104 | Function has 408 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 305 | Function has 374 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 137 | Function has 158 lines. Should be < 100 lines. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 412 | Function has 312 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 734 | Function has 159 lines. Should be < 100 lines. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 904 | Function has 128 lines. Should be < 100 lines. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1072 | Function has 312 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1387 | Function has 591 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 130 | Function has 780 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 543 | Function has 720 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 164 | Function has 117 lines. Should be < 100 lines. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 490 | Function has 501 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 53 | Function has 746 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/components/CriticalityMatrix.tsx` | 73 | Function has 305 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 208 | Function has 1150 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 140 | Function has 376 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 184 | Function has 211 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/pages/FMEADashboard.tsx` | 389 | Function has 642 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/pages/WorksheetDetailPage.tsx` | 32 | Function has 288 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 30 | Function has 271 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/fmea/pages/worksheet-detail/useWorksheetHandlers.ts` | 18 | Function has 250 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/home/pages/Dashboard.tsx` | 39 | Function has 155 lines. Should be < 100 lines. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 100 | Function has 276 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/home/pages/LandingPage.tsx` | 39 | Function has 617 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/home/pages/Login.tsx` | 27 | Function has 316 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/AlertsPage.tsx` | 53 | Function has 227 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/GatewayFormPage.tsx` | 18 | Function has 301 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/GatewaysPage.tsx` | 43 | Function has 243 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/IoTDashboardPage.tsx` | 239 | Function has 313 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/SensorFormPage.tsx` | 35 | Function has 368 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/iot/pages/SensorsPage.tsx` | 68 | Function has 264 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/meters/pages/MeterDashboardPage.tsx` | 243 | Function has 332 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/meters/pages/MeterFormPage.tsx` | 25 | Function has 348 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/ApplyPMTasksModal.tsx` | 26 | Function has 353 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/CapacityOverview.tsx` | 79 | Function has 538 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 59 | Function has 813 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/TechnicianSwimlaneCalendar.tsx` | 158 | Function has 314 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/capacity/ScheduleLookahead.tsx` | 41 | Function has 229 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/capacity/TechnicianDetailModal.tsx` | 36 | Function has 306 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/capacity/TechnicianGrid.tsx` | 34 | Function has 285 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/capacity/TechnicianRosterTable.tsx` | 39 | Function has 242 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 34 | Function has 261 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 28 | Function has 284 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/template-builder/ActivitiesTab.tsx` | 19 | Function has 265 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/components/template-builder/BasicInfoTab.tsx` | 10 | Function has 218 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/hooks/useCapacityComputations.ts` | 51 | Function has 474 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/hooks/useTechnicianMetrics.ts` | 50 | Function has 206 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/AIChat.tsx` | 46 | Function has 330 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 203 | Function has 1373 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 97 | Function has 254 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMAssignTemplate.tsx` | 20 | Function has 348 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 146 | Function has 521 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 45 | Function has 344 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMPrograms.tsx` | 92 | Function has 466 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMTemplateBuilder.tsx` | 23 | Function has 751 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 141 | Function has 356 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 64 | Function has 645 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 63 | Function has 1223 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 413 | Function has 107 lines. Should be < 100 lines. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 700 | Function has 116 lines. Should be < 100 lines. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 709 | Function has 105 lines. Should be < 100 lines. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 53 | Function has 279 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 126 | Function has 268 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/reports/pages/ExecutiveDashboard.tsx` | 54 | Function has 343 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/reports/pages/FinancialReports.tsx` | 517 | Function has 319 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/scheduled-reports/pages/ScheduledReportFormPage.tsx` | 49 | Function has 338 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/scheduled-reports/pages/ScheduledReportsDashboardPage.tsx` | 305 | Function has 273 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/spare-parts/components/SparePartOverview.tsx` | 26 | Function has 297 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 132 | Function has 470 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 199 | Function has 139 lines. Should be < 100 lines. |
| 🔴 | `features/spare-parts/pages/SparePartDetailPage.tsx` | 41 | Function has 203 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 100 | Function has 1196 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 229 | Function has 192 lines. Should be < 100 lines. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 230 | Function has 190 lines. Should be < 100 lines. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 579 | Function has 108 lines. Should be < 100 lines. |
| 🔴 | `features/work/components/WorkOrderBasicDetails.tsx` | 35 | Function has 222 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderChecklist.tsx` | 12 | Function has 272 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderChecklist.tsx` | 132 | Function has 132 lines. Should be < 100 lines. |
| 🔴 | `features/work/components/WorkOrderCloseout.tsx` | 38 | Function has 378 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 21 | Function has 220 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderLabor.tsx` | 32 | Function has 539 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 38 | Function has 519 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 20 | Function has 289 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderPrintView.tsx` | 57 | Function has 373 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderSafety.tsx` | 26 | Function has 342 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 70 | Function has 349 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 441 | Function has 397 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 90 | Function has 444 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 363 | Function has 170 lines. Should be < 100 lines. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 557 | Function has 573 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/pages/WorkOrderDetailsPage.tsx` | 37 | Function has 323 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 291 | Function has 169 lines. Should be < 100 lines. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 462 | Function has 129 lines. Should be < 100 lines. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 593 | Function has 940 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 833 | Function has 125 lines. Should be < 100 lines. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 835 | Function has 114 lines. Should be < 100 lines. |
| 🟠 | `App.tsx` | 124 | Function has 161 lines. Should be < 100 lines. |
| 🟠 | `components/EnterpriseFeatureGate.tsx` | 13 | Function has 132 lines. Should be < 100 lines. |
| 🟠 | `components/audit/GlobalAuditContextMenu.tsx` | 35 | Function has 140 lines. Should be < 100 lines. |
| 🟠 | `components/forms/HierarchicalLocationPicker.tsx` | 28 | Function has 161 lines. Should be < 100 lines. |
| 🟠 | `components/forms/HierarchyNavigator.tsx` | 150 | Function has 103 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/ScheduleDaySelector.tsx` | 19 | Function has 121 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/ScheduleTimeRangePicker.tsx` | 12 | Function has 133 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/UserDetailsModal.tsx` | 13 | Function has 145 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/crew-management/ScheduleForm.tsx` | 24 | Function has 130 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/crew-management/crew-management.reducer.ts` | 67 | Function has 128 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/technician-management/TechnicianList.tsx` | 88 | Function has 187 lines. Should be < 100 lines. |
| 🟠 | `features/administration/components/technician-management/useTechnicianManagement.ts` | 16 | Function has 119 lines. Should be < 100 lines. |
| 🟠 | `features/administration/pages/PDFViewer.tsx` | 13 | Function has 105 lines. Should be < 100 lines. |
| 🟠 | `features/administration/pages/audit-system/AuditLogTable.tsx` | 16 | Function has 132 lines. Should be < 100 lines. |
| 🟠 | `features/administration/pages/audit-system/SearchFilters.tsx` | 14 | Function has 112 lines. Should be < 100 lines. |
| 🟠 | `features/administration/pages/core-enterprise/ImportCards.tsx` | 23 | Function has 182 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/asset-detail/FinancialTab.tsx` | 47 | Function has 178 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/asset-detail/PMProgramsTab.tsx` | 30 | Function has 167 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/assets-management/AssetsTable.tsx` | 157 | Function has 130 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 11 | Function has 110 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/assets-management/assets-management.utils.ts` | 247 | Function has 106 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/iso-hierarchy/CreateHierarchyForm.tsx` | 32 | Function has 159 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 16 | Function has 124 lines. Should be < 100 lines. |
| 🟠 | `features/assets/components/iso-hierarchy/HierarchyTreeNode.tsx` | 54 | Function has 122 lines. Should be < 100 lines. |
| 🟠 | `features/assets/pages/EquipmentRegistry.tsx` | 58 | Function has 168 lines. Should be < 100 lines. |
| 🟠 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 220 | Function has 139 lines. Should be < 100 lines. |
| 🟠 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 364 | Function has 194 lines. Should be < 100 lines. |
| 🟠 | `features/downtime/components/DigitalTwinViewer.tsx` | 180 | Function has 153 lines. Should be < 100 lines. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 117 | Function has 146 lines. Should be < 100 lines. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 280 | Function has 116 lines. Should be < 100 lines. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 406 | Function has 134 lines. Should be < 100 lines. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1105 | Function has 104 lines. Should be < 100 lines. |
| 🟠 | `features/fmea/components/CreateWorksheetModal.tsx` | 143 | Function has 139 lines. Should be < 100 lines. |
| 🟠 | `features/fmea/components/CreateWorksheetModal.tsx` | 284 | Function has 130 lines. Should be < 100 lines. |
| 🟠 | `features/fmea/pages/worksheet-detail/ActionModal.tsx` | 18 | Function has 124 lines. Should be < 100 lines. |
| 🟠 | `features/fmea/pages/worksheet-detail/ActionsTab.tsx` | 11 | Function has 140 lines. Should be < 100 lines. |
| 🟠 | `features/fmea/pages/worksheet-detail/PMGenerationModal.tsx` | 20 | Function has 133 lines. Should be < 100 lines. |
| 🟠 | `features/home/components/dashboard/InsightsAlertsSidebar.tsx` | 14 | Function has 114 lines. Should be < 100 lines. |
| 🟠 | `features/home/components/signup/SignupForm.tsx` | 19 | Function has 173 lines. Should be < 100 lines. |
| 🟠 | `features/meters/pages/MetersListPage.tsx` | 57 | Function has 199 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/PMCalendarGrid.tsx` | 57 | Function has 197 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/ActionRequiredTable.tsx` | 28 | Function has 165 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/CommandCenterMetrics.tsx` | 36 | Function has 179 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/QuickStatsPanel.tsx` | 41 | Function has 141 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/SimpleAutoAssignModal.tsx` | 24 | Function has 147 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/SimpleTechnicianModal.tsx` | 19 | Function has 121 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/TechnicianCard.tsx` | 29 | Function has 179 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/TechnicianRosterTable.tsx` | 104 | Function has 171 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/capacity/UnassignedWOPanel.tsx` | 31 | Function has 200 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/pm-dashboard/CalendarTab.tsx` | 21 | Function has 126 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/pm-dashboard/SchedulesTab.tsx` | 25 | Function has 148 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/template-builder/PartsTab.tsx` | 10 | Function has 148 lines. Should be < 100 lines. |
| 🟠 | `features/planning/components/template-builder/SafetyTab.tsx` | 11 | Function has 165 lines. Should be < 100 lines. |
| 🟠 | `features/planning/hooks/useRiskAnalysis.ts` | 36 | Function has 166 lines. Should be < 100 lines. |
| 🟠 | `features/planning/hooks/useRiskAnalysis.ts` | 52 | Function has 132 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/FlipMetricCard.tsx` | 40 | Function has 170 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 32 | Function has 134 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 33 | Function has 121 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 170 | Function has 126 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 171 | Function has 113 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 300 | Function has 130 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 301 | Function has 116 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 434 | Function has 136 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 435 | Function has 123 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 574 | Function has 132 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/KPISections.tsx` | 575 | Function has 119 lines. Should be < 100 lines. |
| 🟠 | `features/reports/components/executive/exportData.ts` | 7 | Function has 186 lines. Should be < 100 lines. |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 209 | Function has 158 lines. Should be < 100 lines. |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 369 | Function has 146 lines. Should be < 100 lines. |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 838 | Function has 129 lines. Should be < 100 lines. |
| 🟠 | `features/reports/pages/FinancialReports.tsx` | 969 | Function has 192 lines. Should be < 100 lines. |
| 🟠 | `features/reports/utils/exportService.ts` | 54 | Function has 102 lines. Should be < 100 lines. |
| 🟠 | `features/spare-parts/pages/StockAlertsPage.tsx` | 27 | Function has 125 lines. Should be < 100 lines. |
| 🟠 | `features/work/components/ui/WorkOrderHeader.tsx` | 27 | Function has 193 lines. Should be < 100 lines. |
| 🟠 | `features/work/components/ui/WorkOrderTimer.tsx` | 61 | Function has 170 lines. Should be < 100 lines. |
| 🟠 | `hooks/TenantFeaturesProvider.tsx` | 82 | Function has 111 lines. Should be < 100 lines. |
| 🟠 | `hooks/useWebSocket.ts` | 62 | Function has 196 lines. Should be < 100 lines. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `components/SplashScreen.tsx` | 38 | Function has 220 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/settings/StepLeaderboard.tsx` | 87 | Function has 209 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/work-orders/TaskList.tsx` | 96 | Function has 525 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🔴 | `components/work-orders/TaskList.tsx` | 362 | Function has 140 lines. Should be < 100 lines. |
| 🔴 | `hooks/useHealthData.ts` | 61 | Function has 216 lines. Should be < 100 lines (CRITICAL threshold: 200). |
| 🟠 | `components/SyncStatusIndicator.tsx` | 22 | Function has 114 lines. Should be < 100 lines. |
| 🟠 | `components/smms/FloatingTabBar.tsx` | 13 | Function has 102 lines. Should be < 100 lines. |
| 🟠 | `components/smms/ModuleTile.tsx` | 28 | Function has 127 lines. Should be < 100 lines. |
| 🟠 | `components/smms/SMSSSearchBar.tsx` | 24 | Function has 110 lines. Should be < 100 lines. |
| 🟠 | `components/ui/SlideAction.tsx` | 35 | Function has 109 lines. Should be < 100 lines. |
| 🟠 | `components/work-orders/SignatureCanvas.tsx` | 27 | Function has 127 lines. Should be < 100 lines. |
| 🟠 | `hooks/useOfflineSync.ts` | 47 | Function has 171 lines. Should be < 100 lines. |


---

<a id="tight-coupling"></a>

## TIGHT_COUPLING

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `Dashboard.tsx` | 3 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `middleware/permission_middleware.py` | 18 | Database module imported in middleware. Consider injecting DB access through dependency injection or service layer. |
| 🟠 | `middleware/permission_middleware.py` | 19 | Database module imported in middleware. Consider injecting DB access through dependency injection or service layer. |
| 🟠 | `middleware/tenant_context.py` | 9 | Database module imported in middleware. Consider injecting DB access through dependency injection or service layer. |
| 🟠 | `models/iso14224.py` | 8 | Importing 10+ items from single module indicates tight coupling. Consider facade pattern. |
| 🟠 | `models/spare_parts.py` | 21 | Importing 10+ items from single module indicates tight coupling. Consider facade pattern. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `components/audit/GlobalAuditDrawer.tsx` | 18 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/administration/components/TechnicianManagement.tsx` | 23 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/administration/pages/CoreEnterprise.tsx` | 25 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/administration/pages/SuperAdminDashboard.tsx` | 4 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/approvals/pages/ApprovalDashboardPage.tsx` | 7 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 19 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/assets/components/iso-hierarchy/useHierarchyData.ts` | 6 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/assets/pages/AssetDetail.tsx` | 5 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/assets/pages/AssetsManagement.tsx` | 24 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/assets/pages/ISOHierarchyPage.tsx` | 20 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 7 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/cycle-counting/pages/CycleCountDashboardPage.tsx` | 25 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/components/AICopilotAnalysis.tsx` | 14 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 9 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 8 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 14 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/pages/DowntimeEventsPage.tsx` | 9 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 9 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 14 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 40 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/fmea/components/FMEAItemsGrid.tsx` | 7 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 13 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/fmea/pages/WorksheetDetailPage.tsx` | 10 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/home/pages/Dashboard.tsx` | 22 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/home/pages/LandingPage.tsx` | 22 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/iot/pages/IoTDashboardPage.tsx` | 11 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/iot/pages/SensorsPage.tsx` | 8 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/meters/pages/MeterDashboardPage.tsx` | 10 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/components/TechnicianRow.tsx` | 13 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/hooks/useTechnicianMetrics.ts` | 17 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/pages/CapacityLivePage.tsx` | 11 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/pages/CapacityPage.tsx` | 22 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/pages/PMDashboard.tsx` | 24 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 21 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/reports/pages/ExecutiveDashboard.tsx` | 3 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/scheduled-reports/pages/ScheduledReportsDashboardPage.tsx` | 9 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟠 | `features/work/components/WorkOrderTasks.tsx` | 13 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟡 | `features/administration/components/technician-management/TechnicianList.tsx` | 8 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟡 | `features/fmea/pages/worksheet-detail/useWorksheetDetail.ts` | 6 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |
| 🟡 | `features/reports/utils/kpiConfig.ts` | 10 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `components/work-orders/TaskList.tsx` | 2 | Large destructured import indicates tight coupling. Consider grouping or facade pattern. |


---

<a id="schema-debt"></a>

## SCHEMA_DEBT

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `models/spare_parts.py` | 423 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🔴 | `models/spare_parts.py` | 424 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🔴 | `models/spare_parts.py` | 489 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🔴 | `models/spare_parts.py` | 491 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/downtime.py` | 229 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/downtime.py` | 231 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/fmea.py` | 408 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/fmea.py` | 409 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/iot_integration.py` | 265 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/iot_integration.py` | 347 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/iso14224.py` | 370 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/maintenance_plans.py` | 184 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/maintenance_plans.py` | 185 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/maintenance_plans.py` | 217 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/maintenance_plans.py` | 218 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/meter_tracking.py` | 129 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/meter_tracking.py` | 162 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 180 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 181 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 183 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 184 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 244 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 274 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/pm_system.py` | 275 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_comment.py` | 47 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_comment.py` | 49 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_failure_data.py` | 41 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_failure_data.py` | 43 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_labor.py` | 41 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_labor.py` | 43 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_material.py` | 41 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_material.py` | 43 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_measurement.py` | 41 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_measurement.py` | 43 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_safety.py` | 40 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_safety.py` | 42 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_safety_acknowledgment.py` | 45 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_safety_acknowledgment.py` | 47 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_task.py` | 39 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |
| 🟠 | `models/work_order_task.py` | 41 | Foreign key references legacy table "work_order". Update to reference "work_orders" after schema migration. |


---

<a id="other"></a>

## OTHER

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `models/building_automation.py` | 66 | Class "BACnetDevice" doesn't match table name "bacnet_devices". Expected class name: "BacnetDevice" for consistency. |
| 🟠 | `models/building_automation.py` | 118 | Class "BACnetObject" doesn't match table name "bacnet_objects". Expected class name: "BacnetObject" for consistency. |
| 🟠 | `models/core.py` | 369 | Class "PMProgram" doesn't match table name "pm_programs". Expected class name: "PmProgram" for consistency. |
| 🟠 | `models/fmea.py` | 66 | Class "FMEARiskThreshold" doesn't match table name "fmea_risk_thresholds". Expected class name: "FmeaRiskThreshold" for consistency. |
| 🟠 | `models/fmea.py` | 144 | Class "FMEAWorksheet" doesn't match table name "fmea_worksheets". Expected class name: "FmeaWorksheet" for consistency. |
| 🟠 | `models/fmea.py` | 262 | Class "FMEAAnalysisItem" doesn't match table name "fmea_analysis_items". Expected class name: "FmeaAnalysisItem" for consistency. |
| 🟠 | `models/fmea.py` | 373 | Class "FMEAAction" doesn't match table name "fmea_actions". Expected class name: "FmeaAction" for consistency. |
| 🟠 | `models/iot_integration.py` | 72 | Class "IoTGateway" doesn't match table name "iot_gateways". Expected class name: "IotGateway" for consistency. |
| 🟠 | `models/iot_integration.py` | 114 | Class "IoTSensor" doesn't match table name "iot_sensors". Expected class name: "IotSensor" for consistency. |
| 🟠 | `models/iot_integration.py` | 322 | Class "CBMTrigger" doesn't match table name "cbm_triggers". Expected class name: "CbmTrigger" for consistency. |
| 🟠 | `models/iso14224.py` | 22 | Class "ISOLevel" doesn't match table name "iso_levels". Expected class name: "IsoLevel" for consistency. |
| 🟠 | `models/iso14224.py` | 76 | Class "ISOEquipmentClass" doesn't match table name "iso_equipment_classes". Expected class name: "IsoEquipmentClasse" for consistency. |
| 🟠 | `models/iso14224.py` | 96 | Class "ISOFailureMode" doesn't match table name "iso_failure_modes". Expected class name: "IsoFailureMode" for consistency. |
| 🟠 | `models/iso14224.py` | 116 | Class "ISOMaintenanceStrategy" doesn't match table name "iso_maintenance_strategies". Expected class name: "IsoMaintenanceStrategy" for consistency. |
| 🟠 | `models/iso14224.py` | 185 | Class "SystemISO" doesn't match table name "systems_iso". Expected class name: "SystemsIso" for consistency. |
| 🟠 | `models/iso14224.py` | 238 | Class "ComponentISO" doesn't match table name "components_iso". Expected class name: "ComponentsIso" for consistency. |
| 🟠 | `models/iso14224.py` | 316 | Class "PartISO" doesn't match table name "parts_iso". Expected class name: "PartsIso" for consistency. |
| 🟠 | `models/meter_tracking.py` | 135 | Class "MeterBasedPMTrigger" doesn't match table name "meter_based_pm_triggers". Expected class name: "MeterBasedPmTrigger" for consistency. |
| 🟠 | `models/pm_system.py` | 23 | Class "PMTemplate" doesn't match table name "pm_templates". Expected class name: "PmTemplate" for consistency. |
| 🟠 | `models/pm_system.py` | 86 | Class "PMTemplateActivity" doesn't match table name "pm_template_activities". Expected class name: "PmTemplateActivity" for consistency. |
| 🟠 | `models/pm_system.py` | 132 | Class "PMTemplatePart" doesn't match table name "pm_template_parts". Expected class name: "PmTemplatePart" for consistency. |
| 🟠 | `models/pm_system.py` | 155 | Class "AssetPMSchedule" doesn't match table name "asset_pm_schedules". Expected class name: "AssetPmSchedule" for consistency. |
| 🟠 | `models/pm_system.py` | 214 | Class "PMProposal" doesn't match table name "pm_proposals". Expected class name: "PmProposal" for consistency. |
| 🟠 | `models/pm_system.py` | 255 | Class "PMCompletionHistory" doesn't match table name "pm_completion_history". Expected class name: "PmCompletionHistory" for consistency. |
| 🟠 | `models/spare_parts.py` | 582 | Class "SparePartISOClassLink" doesn't match table name "spare_part_iso_classes". Expected class name: "SparePartIsoClasse" for consistency. |
| 🟡 | `models/ai_embeddings.py` | 12 | Class "AIEmbedding" doesn't match table name "ai_embeddings". Expected class name: "AiEmbedding" for consistency. |
| 🟡 | `models/ai_embeddings.py` | 34 | Class "AIChatSession" doesn't match table name "ai_chat_sessions". Expected class name: "AiChatSession" for consistency. |
| 🟡 | `models/ai_embeddings.py` | 50 | Class "AIChatLog" doesn't match table name "ai_chat_logs". Expected class name: "AiChatLog" for consistency. |
| 🟡 | `models/ai_extracted_data.py` | 25 | Class "AIExtractedManualData" doesn't match table name "ai_extracted_manual_data". Expected class name: "AiExtractedManualData" for consistency. |
| 🟡 | `models/mfa.py` | 15 | Class "UserMFA" doesn't match table name "user_mfa". Expected class name: "UserMfa" for consistency. |
| 🟡 | `models/mfa.py` | 48 | Class "MFAVerificationLog" doesn't match table name "mfa_verification_logs". Expected class name: "MfaVerificationLog" for consistency. |
| 🟡 | `models/oem.py` | 18 | Class "OEM" doesn't match table name "oems". Expected class name: "Oem" for consistency. |
| 🟡 | `models/oem.py` | 61 | Class "OEMManual" doesn't match table name "oem_manuals". Expected class name: "OemManual" for consistency. |


---

<a id="god-file"></a>

## GOD_FILE

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `services/downtime_service.py` | 1 | File exceeds 2,000 lines (2178 lines). Must be reduced to < 500 lines. |


---

<a id="layering-violation"></a>

## LAYERING_VIOLATION

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `middleware/rls_context.py` | 111 | Database session/connection in middleware detected. Middleware should be "thin" - move DB access to service layer. Risk: Connection pool exhaustion under high load. |


---

