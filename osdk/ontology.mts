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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8131 under ADR-2608130100 and ADR-0093.",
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

export const objProductionRun = defineObject({
  apiName: "ProductionRun",
  displayName: "Production Run",
  pluralDisplayName: "Production Runs",
  description: "A single chemical manufacturing batch or production run tracked through its lifecycle.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    batchCode: str(),
    productSku: str(),
    plannedQuantityKg: dbl(),
    actualQuantityKg: dbl(),
    status: str(),
    startedAt: ts(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShift = defineObject({
  apiName: "CrewShift",
  displayName: "Crew Shift",
  pluralDisplayName: "Crew Shifts",
  description: "A scheduled shift assignment linking operators to a production run or plant area.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    shiftDate: ts(),
    shiftWindow: str(),
    assignedOperatorCount: int(),
    isStaffed: bool(),
    supervisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue or hazard observation raised during plant operations.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severityLevel: str(),
    hazardCategory: str(),
    reportedBy: str(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An administrative or equipment supply order coordinated for plant operations.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCostUsd: dbl(),
    orderStatus: str(),
    requestedAt: ts(),
    fulfilledAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy rule that gates actor actions within the coordination service.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    policyCategory: str(),
    isActive: bool(),
    enforcedBy: str(),
    lastEvaluatedAt: ts(),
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
  description: "An immutable audit record capturing a state transition or action in the coordination system.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    targetEntityId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunHasSafetyConcern = defineLink({
  apiName: "runHasSafetyConcern",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "productionRun",
      displayName: "productionRun",
      pluralDisplayName: "productionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkShiftCoversRun = defineLink({
  apiName: "shiftCoversRun",
  one: {
    object: objCrewShift,
    metadata: {
      apiName: "coveredRuns",
      displayName: "coveredRuns",
      pluralDisplayName: "coveredRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "shift",
      displayName: "shift",
      pluralDisplayName: "shift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkRunRequiresSupply = defineLink({
  apiName: "runRequiresSupply",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "productionRun",
      displayName: "productionRun",
      pluralDisplayName: "productionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPolicyGovernsAction = defineLink({
  apiName: "policyGovernsAction",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedEntries",
      displayName: "governedEntries",
      pluralDisplayName: "governedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkShiftAssignedToRun = defineLink({
  apiName: "shiftAssignedToRun",
  one: {
    object: objCrewShift,
    metadata: {
      apiName: "assignedRuns",
      displayName: "assignedRuns",
      pluralDisplayName: "assignedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "shiftRef5",
      displayName: "shiftRef5",
      pluralDisplayName: "shiftRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const actionLogProductionRun = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "log-production-run",
  displayName: "Log Production Run",
  description: "Create or update a production run record with batch details and quantity tracking.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    batchCode: reqStr(),
    productSku: reqStr(),
    plannedQuantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewShift = defineCreateObjectAction({
  objectType: objCrewShift,
  apiName: "assign-crew-shift",
  displayName: "Assign Crew Shift",
  description: "Create or modify a crew shift assignment linking operators to a plant area or run.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    shiftDate: reqTs(),
    shiftWindow: reqStr(),
    assignedOperatorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a new safety concern or hazard observation against a production run.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severityLevel: reqStr(),
    hazardCategory: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Create or submit an administrative or equipment supply order for plant operations.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "evaluate-governor-policy",
  displayName: "Evaluate Governor Policy",
  description: "Run a policy evaluation pass to check whether pending actions comply with governance rules.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    isActive: reqBool(),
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
  displayName: "Append Audit Entry",
  description: "Record an immutable audit ledger entry for a state transition or governed action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    targetEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
