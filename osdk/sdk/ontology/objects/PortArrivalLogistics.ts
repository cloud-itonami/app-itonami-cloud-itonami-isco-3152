import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VoyagePlan } from './VoyagePlan.js';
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

export namespace PortArrivalLogistics {
  export type PropertyKeys =
    | 'berthRequested'
    | 'createdAt'
    | 'customsCleared'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedArrivalTime'
    | 'governanceStatus'
    | 'logisticsId'
    | 'pilotageRequired'
    | 'targetPort'
    | 'updatedAt'
    | 'validationDigest'
    | 'vesselName'
    | 'voyagePlanId';

  export interface Links {
    readonly voyagePlan: $SingleLinkAccessor<VoyagePlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BerthRequested'
     */
    readonly berthRequested: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomsCleared'
     */
    readonly customsCleared: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedArrivalTime'
     */
    readonly expectedArrivalTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PilotageRequired'
     */
    readonly pilotageRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPort'
     */
    readonly targetPort: $PropType['string'] | undefined;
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
    readonly voyagePlanId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PortArrivalLogistics, PortArrivalLogistics.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PortArrivalLogistics.Props = keyof PortArrivalLogistics.Props,
  > = $Osdk.Instance<PortArrivalLogistics, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PortArrivalLogistics.Props = keyof PortArrivalLogistics.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PortArrivalLogistics extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PortArrivalLogistics';
  primaryKeyApiName: 'logisticsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PortArrivalLogistics.ObjectSet;
    props: PortArrivalLogistics.Props;
    linksType: PortArrivalLogistics.Links;
    strictProps: PortArrivalLogistics.StrictProps;
    requiredProps: 'logisticsId';
    apiName: 'PortArrivalLogistics';
    description: 'Pre-arrival coordination record for port entry, including berthing, customs, and pilotage requests.';
    displayName: 'Port Arrival Logistics';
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
      voyagePlan: $ObjectMetadata.Link<VoyagePlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logisticsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BerthRequested'
       */
      berthRequested: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomsCleared'
       */
      customsCleared: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedArrivalTime'
       */
      expectedArrivalTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PilotageRequired'
       */
      pilotageRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPort'
       */
      targetPort: $PropertyDef<'string', 'nullable', 'single'>;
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
      voyagePlanId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PortArrivalLogistics';
    status: 'ACTIVE';
    titleProperty: 'logisticsId';
    type: 'object';
    visibility: undefined;
  };
}

export const PortArrivalLogistics = {
  type: 'object',
  apiName: 'PortArrivalLogistics',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logisticsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PortArrivalLogistics',
  },
} satisfies PortArrivalLogistics & { internalDoNotUseMetadata: { rid: string } } as PortArrivalLogistics;
