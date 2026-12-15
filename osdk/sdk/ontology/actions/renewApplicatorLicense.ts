import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewApplicatorLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationExpiry: {
      displayName: 'CalibrationExpiry';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseCode: {
      displayName: 'LicenseCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseeName: {
      displayName: 'LicenseeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sprayerCalibrationStatus: {
      displayName: 'SprayerCalibrationStatus';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Renews an applicator license after sprayer calibration verification, resetting the calibration expiry and reactivating spray-operation authorization.
   */
  export interface Params {
    readonly calibrationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseeName: ActionParam.PrimitiveType<'string'>;

    readonly sprayerCalibrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renews an applicator license after sprayer calibration verification, resetting the calibration expiry and reactivating spray-operation authorization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewApplicatorLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewApplicatorLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renews an applicator license after sprayer calibration verification, resetting the calibration expiry and reactivating spray-operation authorization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationExpiry
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} licenseCode
 * @param {ActionParam.PrimitiveType<"string">} licenseeName
 * @param {ActionParam.PrimitiveType<"string">} [sprayerCalibrationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewApplicatorLicense extends ActionDefinition<renewApplicatorLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewApplicatorLicense';
    description: 'Renews an applicator license after sprayer calibration verification, resetting the calibration expiry and reactivating spray-operation authorization.';
    displayName: 'Renew Applicator License';
    modifiedEntities: {
      ApplicatorLicense: {
        created: true;
        modified: false;
      };
    };
    parameters: renewApplicatorLicense.ParamsDefinition;
    rid: 'ri.action.renew-applicator-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-applicator-license';

    signatures: renewApplicatorLicense.Signatures;
  };
  apiName: 'renewApplicatorLicense';
  type: 'action';
  unsanitizedApiName: 'renew-applicator-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewApplicatorLicense: renewApplicatorLicense = {
  apiName: 'renewApplicatorLicense',
  type: 'action',
  unsanitizedApiName: 'renew-applicator-license',
  osdkMetadata: $osdkMetadata,
};
