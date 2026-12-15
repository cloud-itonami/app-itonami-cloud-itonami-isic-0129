import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTreatmentAdvice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adviceCategory: {
      displayName: 'AdviceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adviceCode: {
      displayName: 'AdviceCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiresApplicatorLicense: {
      displayName: 'RequiresApplicatorLicense';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
  };

  /**
   * Governor approval of a sealed LLM-generated treatment or scheduling advisory, enforcing closed-op-allowlist and applicator-license pre-checks.
   */
  export interface Params {
    readonly adviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly adviceCode: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiresApplicatorLicense?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Governor approval of a sealed LLM-generated treatment or scheduling advisory, enforcing closed-op-allowlist and applicator-license pre-checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTreatmentAdvice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTreatmentAdvice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Governor approval of a sealed LLM-generated treatment or scheduling advisory, enforcing closed-op-allowlist and applicator-license pre-checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adviceCategory
 * @param {ActionParam.PrimitiveType<"string">} adviceCode
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApplicatorLicense]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTreatmentAdvice extends ActionDefinition<approveTreatmentAdvice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTreatmentAdvice';
    description: 'Governor approval of a sealed LLM-generated treatment or scheduling advisory, enforcing closed-op-allowlist and applicator-license pre-checks.';
    displayName: 'Approve Treatment Advice';
    modifiedEntities: {
      TreatmentAdvice: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTreatmentAdvice.ParamsDefinition;
    rid: 'ri.action.approve-treatment-advice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-treatment-advice';

    signatures: approveTreatmentAdvice.Signatures;
  };
  apiName: 'approveTreatmentAdvice';
  type: 'action';
  unsanitizedApiName: 'approve-treatment-advice';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTreatmentAdvice: approveTreatmentAdvice = {
  apiName: 'approveTreatmentAdvice',
  type: 'action',
  unsanitizedApiName: 'approve-treatment-advice',
  osdkMetadata: $osdkMetadata,
};
