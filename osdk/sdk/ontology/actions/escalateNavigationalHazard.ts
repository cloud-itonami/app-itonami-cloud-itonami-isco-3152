import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateNavigationalHazard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardId: {
      displayName: 'HazardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardType: {
      displayName: 'HazardType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    voyagePlanId: {
      displayName: 'VoyagePlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Escalate a navigational hazard to human-in-the-loop review when severity exceeds the governor threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardId: ActionParam.PrimitiveType<'string'>;

    readonly hazardType: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyagePlanId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a navigational hazard to human-in-the-loop review when severity exceeds the governor threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateNavigationalHazard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateNavigationalHazard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a navigational hazard to human-in-the-loop review when severity exceeds the governor threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardId
 * @param {ActionParam.PrimitiveType<"string">} hazardType
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voyagePlanId]
 */
export interface escalateNavigationalHazard extends ActionDefinition<escalateNavigationalHazard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateNavigationalHazard';
    description: 'Escalate a navigational hazard to human-in-the-loop review when severity exceeds the governor threshold.';
    displayName: 'Escalate Navigational Hazard';
    modifiedEntities: {
      NavigationalHazard: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateNavigationalHazard.ParamsDefinition;
    rid: 'ri.action.escalate-navigational-hazard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-navigational-hazard';

    signatures: escalateNavigationalHazard.Signatures;
  };
  apiName: 'escalateNavigationalHazard';
  type: 'action';
  unsanitizedApiName: 'escalate-navigational-hazard';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateNavigationalHazard: escalateNavigationalHazard = {
  apiName: 'escalateNavigationalHazard',
  type: 'action',
  unsanitizedApiName: 'escalate-navigational-hazard',
  osdkMetadata: $osdkMetadata,
};
