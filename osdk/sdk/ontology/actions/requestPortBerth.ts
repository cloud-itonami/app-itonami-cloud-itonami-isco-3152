import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestPortBerth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    berthRequested: {
      displayName: 'BerthRequested';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customsCleared: {
      displayName: 'CustomsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedArrivalTime: {
      displayName: 'ExpectedArrivalTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logisticsId: {
      displayName: 'LogisticsId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pilotageRequired: {
      displayName: 'PilotageRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetPort: {
      displayName: 'TargetPort';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Initiate a berth request for an upcoming port arrival, coordinating with port authorities.
   */
  export interface Params {
    readonly berthRequested?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customsCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedArrivalTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsId: ActionParam.PrimitiveType<'string'>;

    readonly pilotageRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetPort: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;

    readonly voyagePlanId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a berth request for an upcoming port arrival, coordinating with port authorities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestPortBerth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestPortBerth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a berth request for an upcoming port arrival, coordinating with port authorities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [berthRequested]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [customsCleared]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expectedArrivalTime
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logisticsId
 * @param {ActionParam.PrimitiveType<"boolean">} [pilotageRequired]
 * @param {ActionParam.PrimitiveType<"string">} targetPort
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 * @param {ActionParam.PrimitiveType<"string">} [voyagePlanId]
 */
export interface requestPortBerth extends ActionDefinition<requestPortBerth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestPortBerth';
    description: 'Initiate a berth request for an upcoming port arrival, coordinating with port authorities.';
    displayName: 'Request Port Berth';
    modifiedEntities: {
      PortArrivalLogistics: {
        created: true;
        modified: false;
      };
    };
    parameters: requestPortBerth.ParamsDefinition;
    rid: 'ri.action.request-port-berth';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-port-berth';

    signatures: requestPortBerth.Signatures;
  };
  apiName: 'requestPortBerth';
  type: 'action';
  unsanitizedApiName: 'request-port-berth';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestPortBerth: requestPortBerth = {
  apiName: 'requestPortBerth',
  type: 'action',
  unsanitizedApiName: 'request-port-berth',
  osdkMetadata: $osdkMetadata,
};
