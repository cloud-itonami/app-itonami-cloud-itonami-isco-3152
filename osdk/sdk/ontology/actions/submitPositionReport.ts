import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPositionReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    headingDegrees: {
      displayName: 'HeadingDegrees';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'double';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    speedKnots: {
      displayName: 'SpeedKnots';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Record a new position report from the deck officer and trigger governor validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingDegrees?: ActionParam.PrimitiveType<'integer'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly speedKnots?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselName: ActionParam.PrimitiveType<'string'>;

    readonly voyagePlanId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new position report from the deck officer and trigger governor validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPositionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPositionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new position report from the deck officer and trigger governor validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [headingDegrees]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [speedKnots]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselName
 * @param {ActionParam.PrimitiveType<"string">} [voyagePlanId]
 */
export interface submitPositionReport extends ActionDefinition<submitPositionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPositionReport';
    description: 'Record a new position report from the deck officer and trigger governor validation.';
    displayName: 'Submit Position Report';
    modifiedEntities: {
      PositionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPositionReport.ParamsDefinition;
    rid: 'ri.action.submit-position-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-position-report';

    signatures: submitPositionReport.Signatures;
  };
  apiName: 'submitPositionReport';
  type: 'action';
  unsanitizedApiName: 'submit-position-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPositionReport: submitPositionReport = {
  apiName: 'submitPositionReport',
  type: 'action',
  unsanitizedApiName: 'submit-position-report',
  osdkMetadata: $osdkMetadata,
};
