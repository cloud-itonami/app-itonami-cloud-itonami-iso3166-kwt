import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkName: {
      displayName: 'CheckName';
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
    evidenceChecklistComplete: {
      displayName: 'EvidenceChecklistComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resultStatus: {
      displayName: 'ResultStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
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
   * Run a single governor check against a tender submission and record the result.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceChecklistComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly resultStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a single governor check against a tender submission and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a single governor check against a tender submission and record the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceChecklistComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardViolation
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} [resultStatus]
 * @param {ActionParam.PrimitiveType<"string">} [tenderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernorCheck extends ActionDefinition<executeGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernorCheck';
    description: 'Run a single governor check against a tender submission and record the result.';
    displayName: 'Execute Governor Check';
    modifiedEntities: {
      ComplianceGovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernorCheck.ParamsDefinition;
    rid: 'ri.action.execute-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governor-check';

    signatures: executeGovernorCheck.Signatures;
  };
  apiName: 'executeGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'execute-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernorCheck: executeGovernorCheck = {
  apiName: 'executeGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'execute-governor-check',
  osdkMetadata: $osdkMetadata,
};
