import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreatmentAdvice } from './TreatmentAdvice.js';
import type { ComplianceAuditEntry } from './ComplianceAuditEntry.js';
import type { ApplicatorLicense } from './ApplicatorLicense.js';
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

export namespace FieldWorkRecord {
  export type PropertyKeys =
    | 'completedTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'windSpeedKph'
    | 'workCode'
    | 'workType'
    | 'yieldQuantityKg';

  export interface Links {
    readonly applicatorLicense: $SingleLinkAccessor<ApplicatorLicense>;
    readonly complianceAuditEntries: ComplianceAuditEntry.ObjectSet;
    readonly treatmentAdvice: $SingleLinkAccessor<TreatmentAdvice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedTimestamp'
     */
    readonly completedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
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
     *   display name: 'WindSpeedKph'
     */
    readonly windSpeedKph: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkCode'
     */
    readonly workCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkType'
     */
    readonly workType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YieldQuantityKg'
     */
    readonly yieldQuantityKg: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FieldWorkRecord, FieldWorkRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldWorkRecord.Props = keyof FieldWorkRecord.Props,
  > = $Osdk.Instance<FieldWorkRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldWorkRecord.Props = keyof FieldWorkRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldWorkRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldWorkRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldWorkRecord.ObjectSet;
    props: FieldWorkRecord.Props;
    linksType: FieldWorkRecord.Links;
    strictProps: FieldWorkRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldWorkRecord';
    description: 'An append-only record of completed field work (culm harvest, bark stripping, pruning, or spray application) tied to an approved treatment advice.';
    displayName: 'Field Work Record';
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
      applicatorLicense: $ObjectMetadata.Link<ApplicatorLicense, false>;
      complianceAuditEntries: $ObjectMetadata.Link<ComplianceAuditEntry, true>;
      treatmentAdvice: $ObjectMetadata.Link<TreatmentAdvice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedTimestamp'
       */
      completedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WindSpeedKph'
       */
      windSpeedKph: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkCode'
       */
      workCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkType'
       */
      workType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YieldQuantityKg'
       */
      yieldQuantityKg: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.FieldWorkRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldWorkRecord = {
  type: 'object',
  apiName: 'FieldWorkRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldWorkRecord',
  },
} satisfies FieldWorkRecord & { internalDoNotUseMetadata: { rid: string } } as FieldWorkRecord;
