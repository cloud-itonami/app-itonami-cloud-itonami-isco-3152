import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveVoyagePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departurePort: {
      displayName: 'DeparturePort';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    destinationPort: {
      displayName: 'DestinationPort';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedArrivalTime: {
      displayName: 'EstimatedArrivalTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fuelEstimateLitres: {
      displayName: 'FuelEstimateLitres';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plannedDepartureTime: {
      displayName: 'PlannedDepartureTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vesselName: {
      displayName: 'VesselName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyagePlanId: {
      displayName: 'VoyagePlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Governor-gated action to approve a voyage plan, transitioning it from draft to active status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departurePort: ActionParam.PrimitiveType<'string'>;

    readonly destinationPort: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedArrivalTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelEstimateLitres?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plannedDepartureTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;

    readonly voyagePlanId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Governor-gated action to approve a voyage plan, transitioning it from draft to active status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveVoyagePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveVoyagePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Governor-gated action to approve a voyage plan, transitioning it from draft to active status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departurePort
 * @param {ActionParam.PrimitiveType<"string">} destinationPort
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedArrivalTime]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fuelEstimateLitres]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [plannedDepartureTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 * @param {ActionParam.PrimitiveType<"string">} voyagePlanId
 */
export interface approveVoyagePlan extends ActionDefinition<approveVoyagePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveVoyagePlan';
    description: 'Governor-gated action to approve a voyage plan, transitioning it from draft to active status.';
    displayName: 'Approve Voyage Plan';
    modifiedEntities: {
      VoyagePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveVoyagePlan.ParamsDefinition;
    rid: 'ri.action.approve-voyage-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-voyage-plan';

    signatures: approveVoyagePlan.Signatures;
  };
  apiName: 'approveVoyagePlan';
  type: 'action';
  unsanitizedApiName: 'approve-voyage-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveVoyagePlan: approveVoyagePlan = {
  apiName: 'approveVoyagePlan',
  type: 'action',
  unsanitizedApiName: 'approve-voyage-plan',
  osdkMetadata: $osdkMetadata,
};
