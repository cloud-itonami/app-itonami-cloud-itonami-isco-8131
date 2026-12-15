export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8131" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-813-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemplantschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8131" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemical Plant Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8131 (Chemical Products Plant and Machine Operators): governs production-run logging, crew/shift scheduling, safety-concern flagging, and equipment supply order coordination under" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chem-plant-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionRun": "runId",
  "CrewShift": "shiftId",
  "SafetyConcern": "concernId",
  "SupplyOrder": "orderId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "assign-crew-shift": {
    "objectType": "CrewShift",
    "primaryKey": "shiftId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "evaluate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
