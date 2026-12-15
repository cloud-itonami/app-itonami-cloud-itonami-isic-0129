import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCultivationLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropSpecies: {
      displayName: 'CropSpecies';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotCode: {
      displayName: 'LotCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plantingYear: {
      displayName: 'PlantingYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAreaHectares: {
      displayName: 'TotalAreaHectares';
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
  };

  /**
   * Registers a new perennial-crop cultivation lot in the Governor ledger, establishing the hard gate that no downstream action may proceed before registration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropSpecies: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotCode: ActionParam.PrimitiveType<'string'>;

    readonly plantingYear: ActionParam.PrimitiveType<'integer'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAreaHectares?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new perennial-crop cultivation lot in the Governor ledger, establishing the hard gate that no downstream action may proceed before registration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCultivationLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCultivationLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new perennial-crop cultivation lot in the Governor ledger, establishing the hard gate that no downstream action may proceed before registration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropSpecies
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} lotCode
 * @param {ActionParam.PrimitiveType<"integer">} plantingYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [totalAreaHectares]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCultivationLot extends ActionDefinition<registerCultivationLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCultivationLot';
    description: 'Registers a new perennial-crop cultivation lot in the Governor ledger, establishing the hard gate that no downstream action may proceed before registration.';
    displayName: 'Register Cultivation Lot';
    modifiedEntities: {
      CultivationLot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCultivationLot.ParamsDefinition;
    rid: 'ri.action.register-cultivation-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cultivation-lot';

    signatures: registerCultivationLot.Signatures;
  };
  apiName: 'registerCultivationLot';
  type: 'action';
  unsanitizedApiName: 'register-cultivation-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCultivationLot: registerCultivationLot = {
  apiName: 'registerCultivationLot',
  type: 'action',
  unsanitizedApiName: 'register-cultivation-lot',
  osdkMetadata: $osdkMetadata,
};
