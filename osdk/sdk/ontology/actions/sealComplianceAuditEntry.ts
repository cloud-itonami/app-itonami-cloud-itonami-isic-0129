import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealComplianceAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditCode: {
      displayName: 'AuditCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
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
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    governorRuleId: {
      displayName: 'GovernorRuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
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
   * Seals an audit ledger entry as immutable, preventing any subsequent modification and finalizing the compliance trail for a governance decision.
   */
  export interface Params {
    readonly auditCode: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRuleId: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seals an audit ledger entry as immutable, preventing any subsequent modification and finalizing the compliance trail for a governance decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealComplianceAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealComplianceAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seals an audit ledger entry as immutable, preventing any subsequent modification and finalizing the compliance trail for a governance decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRuleId
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealComplianceAuditEntry extends ActionDefinition<sealComplianceAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealComplianceAuditEntry';
    description: 'Seals an audit ledger entry as immutable, preventing any subsequent modification and finalizing the compliance trail for a governance decision.';
    displayName: 'Seal Compliance Audit Entry';
    modifiedEntities: {
      ComplianceAuditEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealComplianceAuditEntry.ParamsDefinition;
    rid: 'ri.action.seal-compliance-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-compliance-audit-entry';

    signatures: sealComplianceAuditEntry.Signatures;
  };
  apiName: 'sealComplianceAuditEntry';
  type: 'action';
  unsanitizedApiName: 'seal-compliance-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealComplianceAuditEntry: sealComplianceAuditEntry = {
  apiName: 'sealComplianceAuditEntry',
  type: 'action',
  unsanitizedApiName: 'seal-compliance-audit-entry',
  osdkMetadata: $osdkMetadata,
};
