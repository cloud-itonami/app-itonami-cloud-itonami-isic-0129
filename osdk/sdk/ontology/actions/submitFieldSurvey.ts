import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFieldSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropHealthFlag: {
      displayName: 'CropHealthFlag';
      multiplicity: false;
      nullable: true;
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
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    soilPh: {
      displayName: 'SoilPh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    surveyCode: {
      displayName: 'SurveyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyorId: {
      displayName: 'SurveyorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyTimestamp: {
      displayName: 'SurveyTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submits a field and crop-condition survey record against a cultivation lot, including soil metrics and crop health flag assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropHealthFlag?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly soilPh: ActionParam.PrimitiveType<'double'>;

    readonly surveyCode: ActionParam.PrimitiveType<'string'>;

    readonly surveyorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a field and crop-condition survey record against a cultivation lot, including soil metrics and crop health flag assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFieldSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFieldSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a field and crop-condition survey record against a cultivation lot, including soil metrics and crop health flag assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cropHealthFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"double">} soilPh
 * @param {ActionParam.PrimitiveType<"string">} surveyCode
 * @param {ActionParam.PrimitiveType<"string">} [surveyorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFieldSurvey extends ActionDefinition<submitFieldSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFieldSurvey';
    description: 'Submits a field and crop-condition survey record against a cultivation lot, including soil metrics and crop health flag assessment.';
    displayName: 'Submit Field Survey';
    modifiedEntities: {
      FieldSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFieldSurvey.ParamsDefinition;
    rid: 'ri.action.submit-field-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-field-survey';

    signatures: submitFieldSurvey.Signatures;
  };
  apiName: 'submitFieldSurvey';
  type: 'action';
  unsanitizedApiName: 'submit-field-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFieldSurvey: submitFieldSurvey = {
  apiName: 'submitFieldSurvey',
  type: 'action',
  unsanitizedApiName: 'submit-field-survey',
  osdkMetadata: $osdkMetadata,
};
