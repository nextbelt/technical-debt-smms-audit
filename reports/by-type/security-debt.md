# SECURITY Debt Report

**Generated:** 2026-01-03 11:23 | **Total:** 537 items

## 📊 Summary

| Subtype | Total | 🔴 Crit | 🟠 High | 🟡 Med | 🟢 Low |
|:--------|------:|--------:|--------:|-------:|-------:|
| [SQL_INJECTION](#sql-injection) | 403 | 403 | 0 | 0 | 0 |
| [OTHER](#other) | 74 | 40 | 34 | 0 | 0 |
| [WEAK_CRYPTO](#weak-crypto) | 46 | 0 | 44 | 2 | 0 |
| [HARDCODED_SECRET](#hardcoded-secret) | 12 | 10 | 2 | 0 | 0 |
| [XSS_RISK](#xss-risk) | 2 | 2 | 0 | 0 | 0 |

---

<a id="sql-injection"></a>

## SQL_INJECTION

### admin/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `Dashboard.tsx` | 227 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `Dashboard.tsx` | 367 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `Dashboard.tsx` | 509 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `Dashboard.tsx` | 521 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `Dashboard.tsx` | 535 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `routes/billing.py` | 512 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |
| 🔴 | `routes/signup.py` | 301 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |
| 🔴 | `services/ai_chat_service.py` | 884 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |
| 🔴 | `services/ai_chat_service.py` | 926 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |
| 🔴 | `services/report_scheduler.py` | 169 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |
| 🔴 | `services/trial_expiration_service.py` | 140 | SQL injection via f-string in execute(). Use cursor.execute(sql, params). |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `components/Navigation.backup.tsx` | 179 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/Navigation.backup.tsx` | 182 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/Navigation.backup.tsx` | 192 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/Navigation.tsx` | 194 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/Navigation.tsx` | 197 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/Navigation.tsx` | 207 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditContextMenu.tsx` | 112 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditContextMenu.tsx` | 127 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 197 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 226 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 289 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/audit/GlobalAuditDrawer.tsx` | 370 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/data-display/ColumnVisibilityControl.tsx` | 231 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/data-display/ColumnVisibilityControl.tsx` | 241 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/data-display/ColumnVisibilityControl.tsx` | 243 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/data-display/ColumnVisibilityControl.tsx` | 244 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 108 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 131 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 135 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 148 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 341 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 345 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 357 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalAssetPicker.tsx` | 399 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchicalLocationPicker.tsx` | 180 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchyNavigator.tsx` | 168 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchyNavigator.tsx` | 224 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchyNavigator.tsx` | 284 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchyNavigator.tsx` | 340 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/HierarchyNavigator.tsx` | 379 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/SearchableSelect.tsx` | 158 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/SearchableSelect.tsx` | 182 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/SearchableSelect.tsx` | 224 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/SearchableSelect.tsx` | 237 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/forms/SearchableSelect.tsx` | 242 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/ui/Alert.tsx` | 30 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/ui/Card.tsx` | 33 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/ui/Select.tsx` | 50 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/ColumnMapper.tsx` | 225 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/ColumnMapper.tsx` | 239 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 116 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 200 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 220 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/CrewManagement.tsx` | 248 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/ScheduleDaySelector.tsx` | 105 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/ScheduleDaySelector.tsx` | 119 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/ScheduleDaySelector.tsx` | 131 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/TechnicianManagement.tsx` | 155 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/TenantManagementModals.tsx` | 346 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 65 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 104 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 132 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 159 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/components/technician-management/TechnicianForm.tsx` | 503 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/DiagnosticPage.tsx` | 309 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/ImportManager.tsx` | 202 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/ImportManager.tsx` | 234 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/ImportManager.tsx` | 251 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 109 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 161 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 320 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 370 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 398 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 351 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 496 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 979 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 990 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 1001 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 1013 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 352 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/core-enterprise/OEMDocumentUpload.tsx` | 160 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/administration/pages/core-enterprise/useCoreEnterpriseData.ts` | 163 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/ai-chat/components/AIChatButton.tsx` | 14 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 306 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 477 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/AIDataDisplay.tsx` | 506 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/AssetSafetyTemplate.tsx` | 285 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/AssetSafetyTemplate.tsx` | 449 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 248 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 281 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 712 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 721 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 728 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 757 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 806 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 948 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 188 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 243 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 261 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 406 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 409 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 418 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 443 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 447 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 472 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 515 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 523 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 546 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 551 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 43 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 57 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 168 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 220 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/asset-detail/DetailsTab.tsx` | 306 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 62 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 71 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 80 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 91 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 100 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyDetailPanel.tsx` | 109 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/components/iso-hierarchy/HierarchyTreeNode.tsx` | 117 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 427 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 528 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 583 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 651 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 665 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 735 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 754 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 166 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 602 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1246 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1255 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1264 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1275 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1284 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1293 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/ISOHierarchyPage.tsx` | 1326 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 99 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 167 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 298 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 344 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 387 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 455 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 508 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 179 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 457 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 173 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 184 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 217 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/assets/pages/QRScanner.tsx` | 229 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/auth/components/AuthStatusIndicator.tsx` | 168 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/api/downtimeApi.ts` | 550 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/AICopilotAnalysis.tsx` | 97 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/AICopilotAnalysis.tsx` | 230 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/AttachmentUploader.tsx` | 169 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 449 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 487 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 495 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 499 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 501 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 509 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 517 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/DigitalTwinViewer.tsx` | 525 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 446 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 463 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 473 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 481 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 681 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/ISOTaxonomyPicker.tsx` | 701 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 199 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 208 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 241 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 257 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/MergeEventsModal.tsx` | 300 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/components/VoiceCommandOverlay.tsx` | 374 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeDashboardPage.tsx` | 458 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 933 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1533 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1888 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventDetailPage.tsx` | 1921 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 442 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 450 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 455 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 550 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 560 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 561 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 562 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 676 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 683 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 684 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 790 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventFormPage.tsx` | 895 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 888 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 902 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 938 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 952 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 995 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1029 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1037 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1057 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1112 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/DowntimeEventsPage.tsx` | 1246 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 85 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 843 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/downtime/pages/QRScannerPage.tsx` | 895 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 495 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 509 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 516 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 530 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 553 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 581 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 588 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 605 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CreateWorksheetModal.tsx` | 641 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CriticalityMatrix.tsx` | 236 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/CriticalityMatrix.tsx` | 324 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 756 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 893 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 918 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 1208 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/EnhancedFailureModeForm.tsx` | 1301 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 416 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 426 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 437 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/components/FMEAItemsGrid.tsx` | 442 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/FMEADashboard.tsx` | 827 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/WorksheetDetailPage.tsx` | 175 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/WorksheetDetailPage.tsx` | 257 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/ActionModal.tsx` | 31 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 92 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 149 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 239 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/FailureModeCard.tsx` | 279 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/HistoryModal.tsx` | 17 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/PMGenerationModal.tsx` | 38 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/fmea/pages/worksheet-detail/worksheet-detail.reducer.ts` | 111 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 191 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 201 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 251 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 345 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/LandingPage.tsx` | 76 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/home/pages/LandingPage.tsx` | 562 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/iot/pages/GatewaysPage.tsx` | 71 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/iot/pages/SensorsPage.tsx` | 95 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/meters/pages/MetersListPage.tsx` | 74 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 287 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 526 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 545 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 577 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 606 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/DynamicActivityBuilder.tsx` | 699 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/capacity/CommandCenterHeader.tsx` | 56 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/capacity/CommandCenterHeader.tsx` | 59 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/capacity/TechnicianGrid.tsx` | 198 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 203 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/capacity/WorkOrderAssignModal.tsx` | 212 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/pm-dashboard/TemplatesTab.tsx` | 153 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/components/template-builder/BasicInfoTab.tsx` | 189 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/AIChat.tsx` | 197 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 607 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 610 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 840 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 1003 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityLivePage.tsx` | 1488 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 245 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 319 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 324 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/CapacityPage.tsx` | 325 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMAssignTemplate.tsx` | 179 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMAssignTemplate.tsx` | 192 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMAssignTemplate.tsx` | 357 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 304 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 354 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 365 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 376 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 387 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 416 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 500 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 572 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMCalendarPage.tsx` | 641 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 211 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 225 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 254 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 325 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 343 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 365 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 376 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMDashboard.tsx` | 381 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMPrograms.tsx` | 425 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMPrograms.tsx` | 464 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMTemplateBuilder.tsx` | 229 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 353 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/planning/pages/PMTemplateBuilderTabbed.tsx` | 426 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 354 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 498 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 551 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 563 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 674 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 682 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 827 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1137 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1140 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1149 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1157 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1164 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1181 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1236 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/purchasing/pages/Requisitions.tsx` | 1247 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 71 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 161 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 193 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 218 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/EnhancedFlipMetricCard.tsx` | 227 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/FlipMetricCard.tsx` | 121 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/FlipMetricCard.tsx` | 152 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 152 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 181 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 210 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 221 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 238 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 250 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 308 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 361 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/InteractiveKPIConsole.tsx` | 371 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/KPICategorySection.tsx` | 118 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/reports/components/MetricCard.tsx` | 56 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/scheduled-reports/pages/ScheduledReportsDashboardPage.tsx` | 288 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartOverview.tsx` | 297 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 181 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 236 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 254 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 402 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 405 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 414 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 439 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 442 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 466 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 509 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 517 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 540 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 547 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 485 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 502 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 865 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 916 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 1245 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 1265 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/SparePartsInventoryPage.tsx` | 1268 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/spare-parts/pages/StockAlertsPage.tsx` | 95 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderCloseout.tsx` | 359 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderCloseout.tsx` | 375 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 76 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 135 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 146 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 157 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 168 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 189 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 205 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderFailureData.tsx` | 222 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderLabor.tsx` | 280 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderLabor.tsx` | 510 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderLabor.tsx` | 535 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 142 | String normalization on security identifier "searchQuery" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 162 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 222 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 364 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 460 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 467 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 469 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 240 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 243 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 245 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 256 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderParts.tsx` | 270 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderTasks.table-backup.tsx` | 678 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/WorkOrderTasks.tsx` | 963 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/ui/WorkOrderHeader.tsx` | 128 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/components/ui/WorkOrderHeader.tsx` | 132 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrderDetailsPage.tsx` | 331 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 530 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 557 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 560 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 562 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 566 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 573 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 575 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 789 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 796 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1284 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1358 | String normalization on security identifier "userSearchQuery" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1361 | String normalization on security identifier "userSearchQuery" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1362 | String normalization on security identifier "userSearchQuery" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1371 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1437 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1453 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1472 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `features/work/pages/WorkOrdersListPage.tsx` | 1489 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `components/smms/SMSSSearchBar.tsx` | 119 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/work-orders/TaskList.tsx` | 411 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/work-orders/TaskList.tsx` | 432 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/work-orders/TaskList.tsx` | 549 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |
| 🔴 | `components/work-orders/TaskList.tsx` | 578 | Potential SQL injection: string interpolation in SQL query. Use parameterized queries. |


---

<a id="other"></a>

## OTHER

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `routes/admin.py` | 745 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/admin.py` | 746 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/ai_routes.py` | 60 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/analytics.py` | 43 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/roles.py` | 468 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/roles.py` | 1329 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/signup.py` | 471 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🔴 | `routes/spare_parts.py` | 39 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/spare_parts.py` | 77 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/spare_parts.py` | 1063 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `routes/user_import.py` | 239 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `services/role_service.py` | 393 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `auth/role_utils.py` | 60 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `auth_utils.py` | 212 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `models/technicians.py` | 152 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 42 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 43 | String normalization on security identifier "tenant_name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 119 | String normalization on security identifier "raw_tenant" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 173 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 200 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 228 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 261 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/asset_import.py` | 294 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/assets.py` | 407 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/import_data.py` | 192 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/import_data.py` | 266 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/import_data.py` | 274 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/mfa.py` | 329 | String normalization on security identifier "user_role" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/qr_scanner.py` | 153 | String normalization on security identifier "func" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/technicians.py` | 261 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/technicians.py` | 266 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/technicians.py` | 345 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `routes/technicians.py` | 355 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `services/pii_service.py` | 238 | String normalization on security identifier "user_role" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `services/pm_auto_wo_generator.py` | 321 | String normalization on security identifier "subtask_type" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `services/user_sync.py` | 249 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `services/user_sync.py` | 256 | String normalization on security identifier "tenant_uuid" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 64 | String normalization on security identifier "userSearch" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 65 | String normalization on security identifier "userSearch" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 252 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/RolesManagement.tsx` | 372 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 137 | String normalization on security identifier "name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 138 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 142 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 147 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/SuperAdminDashboard.tsx` | 152 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 107 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 130 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserDetailPage.tsx` | 272 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 249 | String normalization on security identifier "displayName" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 250 | String normalization on security identifier "displayName" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/administration/pages/UserManagement.tsx` | 261 | String normalization on security identifier "userEmail" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/assets/components/QRCodePrintModal.tsx` | 243 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 651 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🔴 | `features/assets/pages/OEMDetail.tsx` | 57 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 122 | String normalization on security identifier "name" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 151 | String normalization on security identifier "account_number" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 319 | String normalization on security identifier "status" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/assets/pages/OEMList.tsx` | 327 | String normalization on security identifier "status" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/planning/components/TechnicianRow.tsx` | 153 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/purchasing/pages/PurchaseOrders.tsx` | 162 | String normalization on security identifier "po_number" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/spare-parts/components/SparePartQRCodePrintModal.tsx` | 236 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 144 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `features/work/components/WorkOrderOverview.tsx` | 145 | String normalization on security identifier "email" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🔴 | `hooks/useDataQueries.ts` | 508 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/administration/components/crew-management/useCrewManagement.ts` | 24 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/administration/components/crew-management/useCrewManagement.ts` | 30 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/assets/components/asset-detail/DetailsTab.tsx` | 43 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |
| 🟠 | `features/home/components/signup/useSignupForm.ts` | 52 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/home/components/signup/useSignupForm.ts` | 57 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/planning/components/capacity/UnassignedWOPanel.tsx` | 147 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `features/reports/utils/exportService.ts` | 230 | Potential path traversal: file operation with dynamic path. Validate and normalize paths. |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `components/settings/StepLeaderboard.tsx` | 226 | String normalization on security identifier "identifier" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |
| 🟠 | `lib/offlineDatabase.ts` | 221 | String normalization on security identifier "status" detected. If database collation differs from code (e.g., case-insensitive DB), this could cause tenant shadowing or authorization bypass. Ensure consistent normalization at data entry or use case-insensitive DB lookups. |


---

<a id="weak-crypto"></a>

## WEAK_CRYPTO

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `components/feedback/ErrorBoundary.tsx` | 34 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 422 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 427 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/assets/components/FloorPlanDigitalTwin.tsx` | 444 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 60 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 62 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 63 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 64 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/components/TelemetryReplay.tsx` | 65 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/hooks/useDowntimeQueries.ts` | 452 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/hooks/useDowntimeQueries.ts` | 525 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/hooks/useDowntimeQueries.ts` | 528 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 52 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 55 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 56 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 57 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 58 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 59 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 61 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 505 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 515 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 533 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/downtime/pages/QRScannerPage.tsx` | 534 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 457 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 468 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 470 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/fmea/pages/FMEADashboard.tsx` | 471 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/planning/components/ApplyPMTasksModal.tsx` | 103 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/planning/components/ApplyPMTasksModal.tsx` | 104 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/planning/pages/CapacityLivePage.tsx` | 252 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/planning/pages/CapacityLivePage.tsx` | 276 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/reports/components/FlipMetricCard.tsx` | 102 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/reports/components/FlipMetricCard.tsx` | 104 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/reports/components/InteractiveKPIConsole.tsx` | 119 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `features/reports/components/InteractiveKPIConsole.tsx` | 121 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟡 | `features/toast/ToastContext.tsx` | 47 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟡 | `features/toast/ToastContext.tsx` | 48 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |

### mobile/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🟠 | `components/settings/StepLeaderboard.tsx` | 59 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `components/settings/StepLeaderboard.tsx` | 62 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `components/settings/StepLeaderboard.tsx` | 64 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 293 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 296 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 299 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 302 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 305 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |
| 🟠 | `hooks/useHealthData.ts` | 309 | Insecure randomness in security context. Use crypto.getRandomValues() or crypto.randomBytes(). |


---

<a id="hardcoded-secret"></a>

## HARDCODED_SECRET

### backend/app

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `services/cognito_service.py` | 264 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `services/cognito_service.py` | 267 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🟠 | `services/ai_manual_extractor.py` | 568 | Insecure randomness in security context. Use secrets module instead. |
| 🟠 | `services/ai_manual_extractor.py` | 589 | Insecure randomness in security context. Use secrets module instead. |

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `constants/index.ts` | 203 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `constants/index.ts` | 204 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/auth/AuthContext.tsx` | 32 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/auth/AuthContext.tsx` | 232 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 48 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 52 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 64 | Hardcoded secret detected. Move to environment variables or secret manager. |
| 🔴 | `features/home/pages/DemoLogin.tsx` | 76 | Hardcoded secret detected. Move to environment variables or secret manager. |


---

<a id="xss-risk"></a>

## XSS_RISK

### frontend/src

| Sev | File | Line | Issue |
|:---:|:-----|-----:|:------|
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 427 | XSS risk: document.write() used. Use DOM manipulation methods instead. |
| 🔴 | `features/assets/pages/AssetDetail.tsx` | 583 | XSS risk: document.write() used. Use DOM manipulation methods instead. |


---

