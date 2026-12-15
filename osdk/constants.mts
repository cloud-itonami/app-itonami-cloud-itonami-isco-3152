export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3152" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-315-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maritimedeckoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3152" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ships' Deck Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 3152 (Ships' Deck Officers and Pilots) covering voyage planning, position reporting, hazard escalation, and port-arrival logistics coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/maritime-deck-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VoyagePlan": "voyagePlanId",
  "PositionReport": "reportId",
  "NavigationalHazard": "hazardId",
  "PortArrivalLogistics": "logisticsId",
  "DeckGovernorPolicy": "policyId",
  "DeckOperationRecord": "operationId"
} as const;
export const ACTION_BINDINGS = {
  "approve-voyage-plan": {
    "objectType": "VoyagePlan",
    "primaryKey": "voyagePlanId"
  },
  "escalate-navigational-hazard": {
    "objectType": "NavigationalHazard",
    "primaryKey": "hazardId"
  },
  "submit-position-report": {
    "objectType": "PositionReport",
    "primaryKey": "reportId"
  },
  "request-port-berth": {
    "objectType": "PortArrivalLogistics",
    "primaryKey": "logisticsId"
  },
  "commit-deck-operation": {
    "objectType": "DeckOperationRecord",
    "primaryKey": "operationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
