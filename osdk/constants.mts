export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0129" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.perennialcropcultivationcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0129" as const;
export const ONTOLOGY_DISPLAY_NAME = "Perennial Crop Cultivation Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev. 5 0129 coordination ontology for autonomous, compliant perennial-crop cultivation operations spanning bamboo culm harvest, cork oak bark stripping, and ornamental nursery tree management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/perennial-crop-cultivation-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CultivationLot": "entityId",
  "FieldSurvey": "entityId",
  "TreatmentAdvice": "entityId",
  "FieldWorkRecord": "entityId",
  "ComplianceAuditEntry": "entityId",
  "ApplicatorLicense": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cultivation-lot": {
    "objectType": "CultivationLot",
    "primaryKey": "entityId"
  },
  "submit-field-survey": {
    "objectType": "FieldSurvey",
    "primaryKey": "entityId"
  },
  "approve-treatment-advice": {
    "objectType": "TreatmentAdvice",
    "primaryKey": "entityId"
  },
  "log-field-work-completion": {
    "objectType": "FieldWorkRecord",
    "primaryKey": "entityId"
  },
  "seal-compliance-audit-entry": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "renew-applicator-license": {
    "objectType": "ApplicatorLicense",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
