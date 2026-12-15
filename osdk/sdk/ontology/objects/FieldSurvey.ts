import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CultivationLot } from './CultivationLot.js';
import type { TreatmentAdvice } from './TreatmentAdvice.js';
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

export namespace FieldSurvey {
  export type PropertyKeys =
    | 'createdAt'
    | 'cropHealthFlag'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'moisturePercent'
    | 'soilPh'
    | 'surveyCode'
    | 'surveyorId'
    | 'surveyTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cultivationLot: $SingleLinkAccessor<CultivationLot>;
    readonly treatmentAdvices: TreatmentAdvice.ObjectSet;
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
     *   display name: 'CropHealthFlag'
     */
    readonly cropHealthFlag: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MoisturePercent'
     */
    readonly moisturePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilPh'
     */
    readonly soilPh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyCode'
     */
    readonly surveyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyorId'
     */
    readonly surveyorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyTimestamp'
     */
    readonly surveyTimestamp: $PropType['timestamp'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FieldSurvey, FieldSurvey.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldSurvey.Props = keyof FieldSurvey.Props,
  > = $Osdk.Instance<FieldSurvey, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldSurvey.Props = keyof FieldSurvey.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldSurvey extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldSurvey';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldSurvey.ObjectSet;
    props: FieldSurvey.Props;
    linksType: FieldSurvey.Links;
    strictProps: FieldSurvey.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldSurvey';
    description: 'A survey record capturing field topography, soil condition, and crop health indicators for a cultivation lot.';
    displayName: 'Field & Crop Condition Survey';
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
      cultivationLot: $ObjectMetadata.Link<CultivationLot, false>;
      treatmentAdvices: $ObjectMetadata.Link<TreatmentAdvice, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'CropHealthFlag'
       */
      cropHealthFlag: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MoisturePercent'
       */
      moisturePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilPh'
       */
      soilPh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyCode'
       */
      surveyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyorId'
       */
      surveyorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyTimestamp'
       */
      surveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    };
    rid: 'ri.FieldSurvey';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldSurvey = {
  type: 'object',
  apiName: 'FieldSurvey',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldSurvey',
  },
} satisfies FieldSurvey & { internalDoNotUseMetadata: { rid: string } } as FieldSurvey;
