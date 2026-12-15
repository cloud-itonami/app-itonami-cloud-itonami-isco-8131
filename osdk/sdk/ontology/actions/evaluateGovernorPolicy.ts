import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enforcedBy: {
      displayName: 'EnforcedBy';
      multiplicity: false;
      nullable: true;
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
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyCategory: {
      displayName: 'PolicyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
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
   * Run a policy evaluation pass to check whether pending actions comply with governance rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyCategory: ActionParam.PrimitiveType<'string'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a policy evaluation pass to check whether pending actions comply with governance rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a policy evaluation pass to check whether pending actions comply with governance rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enforcedBy]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} policyCategory
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorPolicy extends ActionDefinition<evaluateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorPolicy';
    description: 'Run a policy evaluation pass to check whether pending actions comply with governance rules.';
    displayName: 'Evaluate Governor Policy';
    modifiedEntities: {
      GovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-policy';

    signatures: evaluateGovernorPolicy.Signatures;
  };
  apiName: 'evaluateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorPolicy: evaluateGovernorPolicy = {
  apiName: 'evaluateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-policy',
  osdkMetadata: $osdkMetadata,
};
