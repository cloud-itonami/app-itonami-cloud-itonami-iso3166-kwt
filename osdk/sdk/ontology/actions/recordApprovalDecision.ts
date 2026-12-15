import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordApprovalDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerRef: {
      displayName: 'AuditLedgerRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedBy: {
      displayName: 'DecidedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionType: {
      displayName: 'DecisionType';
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
    rationale: {
      displayName: 'Rationale';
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
   * Commit, hold, or request-approval for a compliance case based on governor pipeline output.
   */
  export interface Params {
    readonly auditLedgerRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedBy: ActionParam.PrimitiveType<'string'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit, hold, or request-approval for a compliance case based on governor pipeline output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordApprovalDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordApprovalDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit, hold, or request-approval for a compliance case based on governor pipeline output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decidedBy
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordApprovalDecision extends ActionDefinition<recordApprovalDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordApprovalDecision';
    description: 'Commit, hold, or request-approval for a compliance case based on governor pipeline output.';
    displayName: 'Record Approval Decision';
    modifiedEntities: {
      ApprovalDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordApprovalDecision.ParamsDefinition;
    rid: 'ri.action.record-approval-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-approval-decision';

    signatures: recordApprovalDecision.Signatures;
  };
  apiName: 'recordApprovalDecision';
  type: 'action';
  unsanitizedApiName: 'record-approval-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordApprovalDecision: recordApprovalDecision = {
  apiName: 'recordApprovalDecision',
  type: 'action',
  unsanitizedApiName: 'record-approval-decision',
  osdkMetadata: $osdkMetadata,
};
