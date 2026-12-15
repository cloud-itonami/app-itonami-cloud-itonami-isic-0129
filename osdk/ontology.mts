import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0129 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCultivationLot = defineObject({
  apiName: "CultivationLot",
  displayName: "Cultivation Lot",
  pluralDisplayName: "Cultivation Lots",
  description: "A registered cultivation lot representing a defined area of perennial crops under management, gated by the Governor before any downstream action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotCode: str(),
    cropSpecies: str(),
    plantingYear: int(),
    totalAreaHectares: dbl(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldSurvey = defineObject({
  apiName: "FieldSurvey",
  displayName: "Field & Crop Condition Survey",
  pluralDisplayName: "Field & Crop Condition Surveys",
  description: "A survey record capturing field topography, soil condition, and crop health indicators for a cultivation lot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surveyCode: str(),
    soilPh: dbl(),
    moisturePercent: dbl(),
    cropHealthFlag: str(),
    surveyTimestamp: ts(),
    surveyorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentAdvice = defineObject({
  apiName: "TreatmentAdvice",
  displayName: "Treatment & Scheduling Advice",
  pluralDisplayName: "Treatment & Scheduling Advices",
  description: "A sealed LLM-generated advisory record proposing treatment or scheduling actions; proposal-only, never auto-executed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adviceCode: str(),
    adviceCategory: str(),
    confidenceScore: dbl(),
    isApproved: bool(),
    generatedTimestamp: ts(),
    requiresApplicatorLicense: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldWorkRecord = defineObject({
  apiName: "FieldWorkRecord",
  displayName: "Field Work Record",
  pluralDisplayName: "Field Work Records",
  description: "An append-only record of completed field work (culm harvest, bark stripping, pruning, or spray application) tied to an approved treatment advice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workCode: str(),
    workType: str(),
    operatorId: str(),
    windSpeedKph: dbl(),
    completedTimestamp: ts(),
    yieldQuantityKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable, append-only audit ledger entry recording a governance decision or compliance check outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditCode: str(),
    decisionOutcome: str(),
    governorRuleId: str(),
    auditTimestamp: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApplicatorLicense = defineObject({
  apiName: "ApplicatorLicense",
  displayName: "Applicator License",
  pluralDisplayName: "Applicator Licenses",
  description: "A license record for a field operator authorized to perform spray or applicator operations, with calibration and interval constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseCode: str(),
    licenseeName: str(),
    calibrationExpiry: ts(),
    sprayerCalibrationStatus: str(),
    issuedTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLotHasFieldSurvey = defineLink({
  apiName: "lotHasFieldSurvey",
  one: {
    object: objCultivationLot,
    metadata: {
      apiName: "fieldSurveys",
      displayName: "fieldSurveys",
      pluralDisplayName: "fieldSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSurvey,
    metadata: {
      apiName: "cultivationLot",
      displayName: "cultivationLot",
      pluralDisplayName: "cultivationLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldSurveyYieldsTreatmentAdvice = defineLink({
  apiName: "fieldSurveyYieldsTreatmentAdvice",
  one: {
    object: objFieldSurvey,
    metadata: {
      apiName: "treatmentAdvices",
      displayName: "treatmentAdvices",
      pluralDisplayName: "treatmentAdvices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentAdvice,
    metadata: {
      apiName: "fieldSurvey",
      displayName: "fieldSurvey",
      pluralDisplayName: "fieldSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentAdviceDrivesFieldWork = defineLink({
  apiName: "treatmentAdviceDrivesFieldWork",
  one: {
    object: objTreatmentAdvice,
    metadata: {
      apiName: "fieldWorkRecords",
      displayName: "fieldWorkRecords",
      pluralDisplayName: "fieldWorkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "treatmentAdvice",
      displayName: "treatmentAdvice",
      pluralDisplayName: "treatmentAdvice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldWorkRecordLoggedToAudit = defineLink({
  apiName: "fieldWorkRecordLoggedToAudit",
  one: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "complianceAuditEntries",
      displayName: "complianceAuditEntries",
      pluralDisplayName: "complianceAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "fieldWorkRecord",
      displayName: "fieldWorkRecord",
      pluralDisplayName: "fieldWorkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicatorLicenseAuthorizesFieldWork = defineLink({
  apiName: "applicatorLicenseAuthorizesFieldWork",
  one: {
    object: objApplicatorLicense,
    metadata: {
      apiName: "fieldWorkRecords",
      displayName: "fieldWorkRecords",
      pluralDisplayName: "fieldWorkRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldWorkRecord,
    metadata: {
      apiName: "applicatorLicense",
      displayName: "applicatorLicense",
      pluralDisplayName: "applicatorLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCultivationLot = defineCreateObjectAction({
  objectType: objCultivationLot,
  apiName: "register-cultivation-lot",
  displayName: "Register Cultivation Lot",
  description: "Registers a new perennial-crop cultivation lot in the Governor ledger, establishing the hard gate that no downstream action may proceed before registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotCode: reqStr(),
    cropSpecies: reqStr(),
    plantingYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFieldSurvey = defineCreateObjectAction({
  objectType: objFieldSurvey,
  apiName: "submit-field-survey",
  displayName: "Submit Field Survey",
  description: "Submits a field and crop-condition survey record against a cultivation lot, including soil metrics and crop health flag assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surveyCode: reqStr(),
    soilPh: reqDbl(),
    moisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTreatmentAdvice = defineCreateObjectAction({
  objectType: objTreatmentAdvice,
  apiName: "approve-treatment-advice",
  displayName: "Approve Treatment Advice",
  description: "Governor approval of a sealed LLM-generated treatment or scheduling advisory, enforcing closed-op-allowlist and applicator-license pre-checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adviceCode: reqStr(),
    adviceCategory: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogFieldWorkCompletion = defineCreateObjectAction({
  objectType: objFieldWorkRecord,
  apiName: "log-field-work-completion",
  displayName: "Log Field Work Completion",
  description: "Appends a completed field work record to the audit ledger, capturing operator identity, wind-speed buffer zone compliance, and yield metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workCode: reqStr(),
    workType: reqStr(),
    operatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealComplianceAuditEntry = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "seal-compliance-audit-entry",
  displayName: "Seal Compliance Audit Entry",
  description: "Seals an audit ledger entry as immutable, preventing any subsequent modification and finalizing the compliance trail for a governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCode: reqStr(),
    decisionOutcome: reqStr(),
    governorRuleId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewApplicatorLicense = defineCreateObjectAction({
  objectType: objApplicatorLicense,
  apiName: "renew-applicator-license",
  displayName: "Renew Applicator License",
  description: "Renews an applicator license after sprayer calibration verification, resetting the calibration expiry and reactivating spray-operation authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseCode: reqStr(),
    licenseeName: reqStr(),
    calibrationExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
