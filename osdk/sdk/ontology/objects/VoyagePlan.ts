import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PositionReport } from './PositionReport.js';
import type { NavigationalHazard } from './NavigationalHazard.js';
import type { PortArrivalLogistics } from './PortArrivalLogistics.js';
import type { DeckOperationRecord } from './DeckOperationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VoyagePlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'departurePort'
    | 'destinationPort'
    | 'egressPermitted'
    | 'estimatedArrivalTime'
    | 'executionMode'
    | 'fuelEstimateLitres'
    | 'governanceStatus'
    | 'operationId'
    | 'plannedDepartureTime'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselName'
    | 'voyagePlanId';

  export interface Links {
    readonly hazards: NavigationalHazard.ObjectSet;
    readonly operationRecords: $SingleLinkAccessor<DeckOperationRecord>;
    readonly portArrivalLogistics: PortArrivalLogistics.ObjectSet;
    readonly positionReports: PositionReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeparturePort'
     */
    readonly departurePort: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationPort'
     */
    readonly destinationPort: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedArrivalTime'
     */
    readonly estimatedArrivalTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FuelEstimateLitres'
     */
    readonly fuelEstimateLitres: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedDepartureTime'
     */
    readonly plannedDepartureTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VesselName'
     */
    readonly vesselName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoyagePlanId'
     */
    readonly voyagePlanId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VoyagePlan, VoyagePlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VoyagePlan.Props = keyof VoyagePlan.Props,
  > = $Osdk.Instance<VoyagePlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VoyagePlan.Props = keyof VoyagePlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VoyagePlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VoyagePlan';
  primaryKeyApiName: 'voyagePlanId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VoyagePlan.ObjectSet;
    props: VoyagePlan.Props;
    linksType: VoyagePlan.Links;
    strictProps: VoyagePlan.StrictProps;
    requiredProps: 'voyagePlanId';
    apiName: 'VoyagePlan';
    description: 'Structured pre-voyage operational plan for a single voyage leg, including route, fuel, and crew assignments.';
    displayName: 'Voyage Plan';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hazards: $ObjectMetadata.Link<NavigationalHazard, true>;
      operationRecords: $ObjectMetadata.Link<DeckOperationRecord, false>;
      portArrivalLogistics: $ObjectMetadata.Link<PortArrivalLogistics, true>;
      positionReports: $ObjectMetadata.Link<PositionReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'voyagePlanId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeparturePort'
       */
      departurePort: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationPort'
       */
      destinationPort: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedArrivalTime'
       */
      estimatedArrivalTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FuelEstimateLitres'
       */
      fuelEstimateLitres: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedDepartureTime'
       */
      plannedDepartureTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VesselName'
       */
      vesselName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoyagePlanId'
       */
      voyagePlanId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.VoyagePlan';
    status: 'ACTIVE';
    titleProperty: 'voyagePlanId';
    type: 'object';
    visibility: undefined;
  };
}

export const VoyagePlan = {
  type: 'object',
  apiName: 'VoyagePlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'voyagePlanId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VoyagePlan',
  },
} satisfies VoyagePlan & { internalDoNotUseMetadata: { rid: string } } as VoyagePlan;
