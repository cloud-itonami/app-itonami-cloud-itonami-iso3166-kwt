import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommercialEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commercialNumber: {
      displayName: 'CommercialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    foreignOwnershipPct: {
      displayName: 'ForeignOwnershipPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    legalNameAr: {
      displayName: 'LegalNameAr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalNameEn: {
      displayName: 'LegalNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Create or update a commercial registration entity record, triggering MOCI verification workflow.
   */
  export interface Params {
    readonly commercialNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foreignOwnershipPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalNameAr: ActionParam.PrimitiveType<'string'>;

    readonly legalNameEn: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a commercial registration entity record, triggering MOCI verification workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommercialEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommercialEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a commercial registration entity record, triggering MOCI verification workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commercialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [foreignOwnershipPct]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} legalNameAr
 * @param {ActionParam.PrimitiveType<"string">} legalNameEn
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommercialEntity extends ActionDefinition<registerCommercialEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommercialEntity';
    description: 'Create or update a commercial registration entity record, triggering MOCI verification workflow.';
    displayName: 'Register Commercial Entity';
    modifiedEntities: {
      CommercialRegistrationEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommercialEntity.ParamsDefinition;
    rid: 'ri.action.register-commercial-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-commercial-entity';

    signatures: registerCommercialEntity.Signatures;
  };
  apiName: 'registerCommercialEntity';
  type: 'action';
  unsanitizedApiName: 'register-commercial-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommercialEntity: registerCommercialEntity = {
  apiName: 'registerCommercialEntity',
  type: 'action',
  unsanitizedApiName: 'register-commercial-entity',
  osdkMetadata: $osdkMetadata,
};
