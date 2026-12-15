import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logFieldWorkCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedTimestamp: {
      displayName: 'CompletedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    operatorId: {
      displayName: 'OperatorId';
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
    windSpeedKph: {
      displayName: 'WindSpeedKph';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    workCode: {
      displayName: 'WorkCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workType: {
      displayName: 'WorkType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldQuantityKg: {
      displayName: 'YieldQuantityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Appends a completed field work record to the audit ledger, capturing operator identity, wind-speed buffer zone compliance, and yield metrics.
   */
  export interface Params {
    readonly completedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windSpeedKph?: ActionParam.PrimitiveType<'double'> | null;

    readonly workCode: ActionParam.PrimitiveType<'string'>;

    readonly workType: ActionParam.PrimitiveType<'string'>;

    readonly yieldQuantityKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a completed field work record to the audit ledger, capturing operator identity, wind-speed buffer zone compliance, and yield metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logFieldWorkCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logFieldWorkCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a completed field work record to the audit ledger, capturing operator identity, wind-speed buffer zone compliance, and yield metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [windSpeedKph]
 * @param {ActionParam.PrimitiveType<"string">} workCode
 * @param {ActionParam.PrimitiveType<"string">} workType
 * @param {ActionParam.PrimitiveType<"double">} [yieldQuantityKg]
 */
export interface logFieldWorkCompletion extends ActionDefinition<logFieldWorkCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logFieldWorkCompletion';
    description: 'Appends a completed field work record to the audit ledger, capturing operator identity, wind-speed buffer zone compliance, and yield metrics.';
    displayName: 'Log Field Work Completion';
    modifiedEntities: {
      FieldWorkRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logFieldWorkCompletion.ParamsDefinition;
    rid: 'ri.action.log-field-work-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-field-work-completion';

    signatures: logFieldWorkCompletion.Signatures;
  };
  apiName: 'logFieldWorkCompletion';
  type: 'action';
  unsanitizedApiName: 'log-field-work-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const logFieldWorkCompletion: logFieldWorkCompletion = {
  apiName: 'logFieldWorkCompletion',
  type: 'action',
  unsanitizedApiName: 'log-field-work-completion',
  osdkMetadata: $osdkMetadata,
};
