import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTender {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    estimatedValueKwd: {
      displayName: 'EstimatedValueKwd';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    publishDate: {
      displayName: 'PublishDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderCategory: {
      displayName: 'TenderCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitleAr: {
      displayName: 'TenderTitleAr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitleEn: {
      displayName: 'TenderTitleEn';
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
  };

  /**
   * Publish a new public tender through the CAPT e-tendering portal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValueKwd?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitleAr: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitleEn: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a new public tender through the CAPT e-tendering portal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTender.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTender.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a new public tender through the CAPT e-tendering portal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadlineDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValueKwd]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} publishDate
 * @param {ActionParam.PrimitiveType<"string">} [tenderCategory]
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitleAr
 * @param {ActionParam.PrimitiveType<"string">} tenderTitleEn
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTender extends ActionDefinition<publishTender.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTender';
    description: 'Publish a new public tender through the CAPT e-tendering portal.';
    displayName: 'Publish Procurement Tender';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTender.ParamsDefinition;
    rid: 'ri.action.publish-tender';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-tender';

    signatures: publishTender.Signatures;
  };
  apiName: 'publishTender';
  type: 'action';
  unsanitizedApiName: 'publish-tender';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTender: publishTender = {
  apiName: 'publishTender',
  type: 'action',
  unsanitizedApiName: 'publish-tender',
  osdkMetadata: $osdkMetadata,
};
