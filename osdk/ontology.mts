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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3152 under ADR-2608130100 and ADR-0093.",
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

export const objVoyagePlan = defineObject({
  apiName: "VoyagePlan",
  displayName: "Voyage Plan",
  pluralDisplayName: "Voyage Plans",
  description: "Structured pre-voyage operational plan for a single voyage leg, including route, fuel, and crew assignments.",
  primaryKeyPropertyApiName: "voyagePlanId",
  titlePropertyApiName: "voyagePlanId",
  implementsInterfaces: interfaceMapping,
  properties: {
    voyagePlanId: str(),
    vesselName: str(),
    departurePort: str(),
    destinationPort: str(),
    plannedDepartureTime: ts(),
    estimatedArrivalTime: ts(),
    fuelEstimateLitres: dbl(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPositionReport = defineObject({
  apiName: "PositionReport",
  displayName: "Position Report",
  pluralDisplayName: "Position Reports",
  description: "Structured navigational position record submitted by the deck officer at regular intervals.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    vesselName: str(),
    latitude: dbl(),
    longitude: dbl(),
    speedKnots: dbl(),
    headingDegrees: int(),
    reportTimestamp: ts(),
    voyagePlanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNavigationalHazard = defineObject({
  apiName: "NavigationalHazard",
  displayName: "Navigational Hazard",
  pluralDisplayName: "Navigational Hazards",
  description: "Identified navigational hazard requiring escalation and mitigation by the deck officer.",
  primaryKeyPropertyApiName: "hazardId",
  titlePropertyApiName: "hazardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hazardId: str(),
    hazardType: str(),
    severityLevel: int(),
    latitude: dbl(),
    longitude: dbl(),
    detectedAt: ts(),
    isResolved: bool(),
    voyagePlanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortArrivalLogistics = defineObject({
  apiName: "PortArrivalLogistics",
  displayName: "Port Arrival Logistics",
  pluralDisplayName: "Port Arrival Logisticses",
  description: "Pre-arrival coordination record for port entry, including berthing, customs, and pilotage requests.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    vesselName: str(),
    targetPort: str(),
    expectedArrivalTime: ts(),
    berthRequested: str(),
    pilotageRequired: bool(),
    customsCleared: bool(),
    voyagePlanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeckGovernorPolicy = defineObject({
  apiName: "DeckGovernorPolicy",
  displayName: "Deck Governor Policy",
  pluralDisplayName: "Deck Governor Policys",
  description: "Governor policy record defining permitted operations and hard constraints for the deck coordination actor.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    maxHazardSeverity: int(),
    maxVoyageDurationHours: int(),
    requiresApprovalAbove: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeckOperationRecord = defineObject({
  apiName: "DeckOperationRecord",
  displayName: "Deck Operation Record",
  pluralDisplayName: "Deck Operation Records",
  description: "Immutable audit-ledger entry recording a committed deck operation decision within the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    decidedBy: str(),
    governorVerdict: str(),
    committedAt: ts(),
    isEscalated: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVoyagePlanHasPositionReports = defineLink({
  apiName: "voyagePlanHasPositionReports",
  one: {
    object: objVoyagePlan,
    metadata: {
      apiName: "positionReports",
      displayName: "positionReports",
      pluralDisplayName: "positionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPositionReport,
    metadata: {
      apiName: "voyagePlan",
      displayName: "voyagePlan",
      pluralDisplayName: "voyagePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyagePlanId",
});

export const linkVoyagePlanEncountersHazard = defineLink({
  apiName: "voyagePlanEncountersHazard",
  one: {
    object: objVoyagePlan,
    metadata: {
      apiName: "hazards",
      displayName: "hazards",
      pluralDisplayName: "hazards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNavigationalHazard,
    metadata: {
      apiName: "voyagePlan",
      displayName: "voyagePlan",
      pluralDisplayName: "voyagePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyagePlanId",
});

export const linkVoyagePlanArrivesAtPort = defineLink({
  apiName: "voyagePlanArrivesAtPort",
  one: {
    object: objVoyagePlan,
    metadata: {
      apiName: "portArrivalLogistics",
      displayName: "portArrivalLogistics",
      pluralDisplayName: "portArrivalLogistics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortArrivalLogistics,
    metadata: {
      apiName: "voyagePlan",
      displayName: "voyagePlan",
      pluralDisplayName: "voyagePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyagePlanId",
});

export const linkDeckGovernorPolicyGovernsOperation = defineLink({
  apiName: "deckGovernorPolicyGovernsOperation",
  one: {
    object: objDeckGovernorPolicy,
    metadata: {
      apiName: "governedOperations",
      displayName: "governedOperations",
      pluralDisplayName: "governedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeckOperationRecord,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkDeckOperationRecordReferencesVoyage = defineLink({
  apiName: "deckOperationRecordReferencesVoyage",
  one: {
    object: objDeckOperationRecord,
    metadata: {
      apiName: "voyagePlan",
      displayName: "voyagePlan",
      pluralDisplayName: "voyagePlan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoyagePlan,
    metadata: {
      apiName: "operationRecords",
      displayName: "operationRecords",
      pluralDisplayName: "operationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionApproveVoyagePlan = defineCreateObjectAction({
  objectType: objVoyagePlan,
  apiName: "approve-voyage-plan",
  displayName: "Approve Voyage Plan",
  description: "Governor-gated action to approve a voyage plan, transitioning it from draft to active status.",
  status: "active",
  parameterConfiguration: {
    voyagePlanId: reqStr(),
    vesselName: reqStr(),
    departurePort: reqStr(),
    destinationPort: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateNavigationalHazard = defineCreateObjectAction({
  objectType: objNavigationalHazard,
  apiName: "escalate-navigational-hazard",
  displayName: "Escalate Navigational Hazard",
  description: "Escalate a navigational hazard to human-in-the-loop review when severity exceeds the governor threshold.",
  status: "active",
  parameterConfiguration: {
    hazardId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPositionReport = defineCreateObjectAction({
  objectType: objPositionReport,
  apiName: "submit-position-report",
  displayName: "Submit Position Report",
  description: "Record a new position report from the deck officer and trigger governor validation.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    vesselName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestPortBerth = defineCreateObjectAction({
  objectType: objPortArrivalLogistics,
  apiName: "request-port-berth",
  displayName: "Request Port Berth",
  description: "Initiate a berth request for an upcoming port arrival, coordinating with port authorities.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    vesselName: reqStr(),
    targetPort: reqStr(),
    expectedArrivalTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDeckOperation = defineCreateObjectAction({
  objectType: objDeckOperationRecord,
  apiName: "commit-deck-operation",
  displayName: "Commit Deck Operation",
  description: "Commit a deck operation decision to the audit ledger after passing governor validation.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    decidedBy: reqStr(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
