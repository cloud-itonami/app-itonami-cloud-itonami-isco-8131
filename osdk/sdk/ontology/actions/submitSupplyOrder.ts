import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSupplyOrder {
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
    estimatedCostUsd: {
      displayName: 'EstimatedCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fulfilledAt: {
      displayName: 'FulfilledAt';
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runId: {
      displayName: 'RunId';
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
   * Create or submit an administrative or equipment supply order for plant operations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or submit an administrative or equipment supply order for plant operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or submit an administrative or equipment supply order for plant operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedCostUsd
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fulfilledAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} [orderStatus]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSupplyOrder extends ActionDefinition<submitSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSupplyOrder';
    description: 'Create or submit an administrative or equipment supply order for plant operations.';
    displayName: 'Submit Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSupplyOrder.ParamsDefinition;
    rid: 'ri.action.submit-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-supply-order';

    signatures: submitSupplyOrder.Signatures;
  };
  apiName: 'submitSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'submit-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSupplyOrder: submitSupplyOrder = {
  apiName: 'submitSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'submit-supply-order',
  osdkMetadata: $osdkMetadata,
};
