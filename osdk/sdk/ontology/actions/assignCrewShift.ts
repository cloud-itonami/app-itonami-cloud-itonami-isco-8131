import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedOperatorCount: {
      displayName: 'AssignedOperatorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isStaffed: {
      displayName: 'IsStaffed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftWindow: {
      displayName: 'ShiftWindow';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supervisorId: {
      displayName: 'SupervisorId';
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
   * Create or modify a crew shift assignment linking operators to a plant area or run.
   */
  export interface Params {
    readonly assignedOperatorCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStaffed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly shiftWindow: ActionParam.PrimitiveType<'string'>;

    readonly supervisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or modify a crew shift assignment linking operators to a plant area or run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or modify a crew shift assignment linking operators to a plant area or run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assignedOperatorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStaffed]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"string">} shiftWindow
 * @param {ActionParam.PrimitiveType<"string">} [supervisorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewShift extends ActionDefinition<assignCrewShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewShift';
    description: 'Create or modify a crew shift assignment linking operators to a plant area or run.';
    displayName: 'Assign Crew Shift';
    modifiedEntities: {
      CrewShift: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewShift.ParamsDefinition;
    rid: 'ri.action.assign-crew-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-shift';

    signatures: assignCrewShift.Signatures;
  };
  apiName: 'assignCrewShift';
  type: 'action';
  unsanitizedApiName: 'assign-crew-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewShift: assignCrewShift = {
  apiName: 'assignCrewShift',
  type: 'action',
  unsanitizedApiName: 'assign-crew-shift',
  osdkMetadata: $osdkMetadata,
};
