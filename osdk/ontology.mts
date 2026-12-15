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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-kwt under ADR-2608130100 and ADR-0093.",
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

export const objCommercialRegistrationEntity = defineObject({
  apiName: "CommercialRegistrationEntity",
  displayName: "Commercial Registration Entity",
  pluralDisplayName: "Commercial Registration Entitys",
  description: "A business entity registered with the Kuwait Business Center (KBC) or electronic commercial-registry service under MOCI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commercialNumber: str(),
    legalNameAr: str(),
    legalNameEn: str(),
    registrationDate: ts(),
    isActive: bool(),
    foreignOwnershipPct: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public tender published by the Central Agency for Public Tenders (CAPT) under Law No. 49 of 2016.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitleAr: str(),
    tenderTitleEn: str(),
    publishDate: ts(),
    deadlineDate: ts(),
    estimatedValueKwd: dbl(),
    tenderCategory: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal obligation derived from Kuwaiti statutes, decrees, or articles such as the General Tenders Law or Income Tax Law.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    obligationDescriptionAr: str(),
    obligationDescriptionEn: str(),
    severity: str(),
    isOverrideable: bool(),
    effectiveDate: ts(),
    entityId: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single check within the Market-Entry Compliance Governor pipeline that validates an entity against statutory requirements.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    priority: int(),
    isHardViolation: bool(),
    resultStatus: str(),
    executedAt: ts(),
    evidenceChecklistComplete: bool(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalDecision = defineObject({
  apiName: "ApprovalDecision",
  displayName: "Approval Decision",
  pluralDisplayName: "Approval Decisions",
  description: "The final decision record produced by the governor pipeline for a market-entry compliance case.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    decidedBy: str(),
    decidedAt: ts(),
    rationale: str(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the compliance audit ledger capturing state transitions and decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventName: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    previousEntryId: str(),
    isImmutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityRegistration = defineLink({
  apiName: "entityRegistration",
  one: {
    object: objCommercialRegistrationEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderSubmission = defineLink({
  apiName: "tenderSubmission",
  one: {
    object: objCommercialRegistrationEntity,
    metadata: {
      apiName: "tenders",
      displayName: "tenders",
      pluralDisplayName: "tenders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "submittingEntity",
      displayName: "submittingEntity",
      pluralDisplayName: "submittingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCheckExecution = defineLink({
  apiName: "governorCheckExecution",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "checks",
      displayName: "checks",
      pluralDisplayName: "checks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkDecisionAuditTrail = defineLink({
  apiName: "decisionAuditTrail",
  one: {
    object: objApprovalDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkCheckViolationMapping = defineLink({
  apiName: "checkViolationMapping",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "violatedObligations",
      displayName: "violatedObligations",
      pluralDisplayName: "violatedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "checking",
      displayName: "checking",
      pluralDisplayName: "checking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const actionRegisterCommercialEntity = defineCreateObjectAction({
  objectType: objCommercialRegistrationEntity,
  apiName: "register-commercial-entity",
  displayName: "Register Commercial Entity",
  description: "Create or update a commercial registration entity record, triggering MOCI verification workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commercialNumber: reqStr(),
    legalNameAr: reqStr(),
    legalNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTender = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "publish-tender",
  displayName: "Publish Procurement Tender",
  description: "Publish a new public tender through the CAPT e-tendering portal.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitleAr: reqStr(),
    tenderTitleEn: reqStr(),
    publishDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Run a single governor check against a tender submission and record the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    priority: reqInt(),
    isHardViolation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordApprovalDecision = defineCreateObjectAction({
  objectType: objApprovalDecision,
  apiName: "record-approval-decision",
  displayName: "Record Approval Decision",
  description: "Commit, hold, or request-approval for a compliance case based on governor pipeline output.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    decidedBy: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the compliance audit ledger chain.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventName: reqStr(),
    eventTimestamp: reqTs(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
