export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kwt" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kwmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kwt" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kuwait Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Kuwait public-sector market-entry compliance, covering commercial registration, procurement tendering, statutory obligations, and the governor-driven approval pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kw-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommercialRegistrationEntity": "entityId",
  "ProcurementTender": "tenderId",
  "StatutoryObligation": "obligationId",
  "ComplianceGovernorCheck": "checkId",
  "ApprovalDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-commercial-entity": {
    "objectType": "CommercialRegistrationEntity",
    "primaryKey": "entityId"
  },
  "publish-tender": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "execute-governor-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "checkId"
  },
  "record-approval-decision": {
    "objectType": "ApprovalDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
