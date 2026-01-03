# Schema Standardization Campaign: CAMP-SCHEMA-001

## Campaign Overview
| Property | Value |
|----------|-------|
| Campaign ID | CAMP-SCHEMA-001 |
| Created | 2026-01-01 |
| Priority | MEDIUM |
| Estimated Effort | 4 hours |
| Affected Files | 6 |
| Affected Tables | 3 |

## Summary

The TDCS scanner identified 35 `INCONSISTENT_SCHEMA` items. After analysis:
- **31 items (89%)**: FALSE POSITIVES due to valid acronym conventions (PM, FMEA, AI, ISO, OEM, MFA, BACnet, IoT, CBM)
- **3 items (8%)**: TRUE INCONSISTENCIES requiring remediation
- **1 item (3%)**: Scanner bug (grammatically incorrect suggestion)

## True Schema Inconsistencies

### 1. `SheetResult` → `ImportSheetResult`
| Property | Current | Proposed |
|----------|---------|----------|
| File | `backend/app/models/import_log.py` |  |
| Class Name | `SheetResult` | `ImportSheetResult` |
| Table Name | `import_sheet_results` | (no change) |
| Issue | Class name missing table prefix | Add `Import` prefix for consistency |
| References | 2 (same file) | |
| Risk | LOW | |

### 2. `ConditionBasedMaintenanceTrigger` → `CBMTrigger`
| Property | Current | Proposed |
|----------|---------|----------|
| File | `backend/app/models/iot_integration.py` |  |
| Class Name | `ConditionBasedMaintenanceTrigger` | `CBMTrigger` |
| Table Name | `cbm_triggers` | (no change) |
| Issue | Long class name doesn't match abbreviated table name | Align with table abbreviation |
| References | 4 files (already aliased as `CBMTrigger` in routes!) | |
| Risk | LOW - already aliased | |

### 3. `DowntimeReviewQueueItem` → `DowntimeReviewQueue`
| Property | Current | Proposed |
|----------|---------|----------|
| File | `backend/app/models/downtime.py` |  |
| Class Name | `DowntimeReviewQueueItem` | `DowntimeReviewQueue` |
| Table Name | `downtime_review_queue` | (no change) |
| Issue | Extra "Item" suffix not in table name | Remove redundant suffix |
| References | 3 files, ~15 usages | |
| Risk | MEDIUM - widespread usage | |

## Remediation Plan

### Phase 1: Preparation (30 min)
1. Create feature branch: `refactor/schema-standardization`
2. Write characterization tests for affected models
3. Verify tests pass on current code

### Phase 2: Model Renaming (1 hour)
1. Rename `SheetResult` → `ImportSheetResult`
   - Update class definition
   - Update relationship back_populates
   
2. Rename `ConditionBasedMaintenanceTrigger` → `CBMTrigger`
   - Update class definition
   - Update `__init__.py` exports
   - Remove alias in `iot_integration.py` routes (use class directly)
   
3. Rename `DowntimeReviewQueueItem` → `DowntimeReviewQueue`
   - Update class definition
   - Update relationship references in `DowntimeEvent`
   - Update all imports in `downtime.py` routes
   - Update all usages in `downtime_service.py`

### Phase 3: Verification (1 hour)
1. Run full test suite
2. Run type checker (mypy)
3. Test affected API endpoints manually
4. Run TDCS scan to verify issues resolved

### Phase 4: Database Migration (1 hour)
No database changes required - only renaming Python classes, not SQL tables.

### Phase 5: Cleanup (30 min)
1. Update TDCS debt registry (mark as RESOLVED)
2. Create PR with documentation
3. Code review

## Files to Modify

```
backend/app/models/import_log.py
  - Line 27: Update relationship string
  - Line 30: Rename class

backend/app/models/iot_integration.py
  - Line 322: Rename class

backend/app/models/__init__.py
  - Line 152: Update import
  - Line 262: Update __all__ export

backend/app/routes/iot_integration.py
  - Line 30: Remove alias, use CBMTrigger directly

backend/app/models/downtime.py
  - Lines 320-321: Update relationship
  - Line 402: Rename class

backend/app/routes/downtime.py
  - Multiple lines: Update all DowntimeReviewQueueItem references

backend/app/services/downtime_service.py
  - Multiple lines: Update all DowntimeReviewQueueItem references
```

## False Positives (No Action Required)

The following 31 items use **valid Python acronym conventions** per PEP-8:
- PM (Preventive Maintenance): PMTemplate, PMTemplateActivity, PMTemplatePart, AssetPMSchedule, PMProposal, PMCompletionHistory, PMProgram, MeterBasedPMTrigger
- FMEA (Failure Mode Effects Analysis): FMEARiskThreshold, FMEAWorksheet, FMEAAnalysisItem, FMEAAction
- ISO (International Organization for Standardization): ISOLevel, ISOEquipmentClass, ISOFailureMode, ISOMaintenanceStrategy, SystemISO, PartISO, SparePartISOClassLink
- OEM (Original Equipment Manufacturer): OEM, OEMManual
- MFA (Multi-Factor Authentication): UserMFA, MFAVerificationLog
- AI (Artificial Intelligence): AIExtractedManualData, AIEmbedding, AIChatSession, AIChatLog
- BACnet (Building Automation Protocol): BACnetDevice, BACnetObject
- IoT (Internet of Things): IoTGateway, IoTSensor

These have been added to the `schema_acronym_allowlist` in `config/tdcs.policy.yaml`.

## Waiver for False Positives

```yaml
waiver:
  approver: "System"
  rationale: "Valid Python naming convention per PEP-8. Acronyms (PM, FMEA, AI, ISO, OEM, MFA, BACnet, IoT) are kept uppercase for readability and industry standard compliance."
  ttl: "permanent"
  ticket_url: null
```

## Sign-off

- [ ] Campaign reviewed by tech lead
- [ ] Tests written for affected models
- [ ] All renames completed
- [ ] Full test suite passing
- [ ] PR approved and merged
- [ ] Debt registry updated
