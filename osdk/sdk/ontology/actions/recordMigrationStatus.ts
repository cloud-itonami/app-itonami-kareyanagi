import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMigrationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrId: {
      displayName: 'AdrId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fromStack: {
      displayName: 'FromStack';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toStack: {
      displayName: 'ToStack';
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
   * Update the completion status and timestamp of a technology migration.
   */
  export interface Params {
    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromStack: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationId: ActionParam.PrimitiveType<'string'>;

    readonly toStack: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the completion status and timestamp of a technology migration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMigrationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMigrationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the completion status and timestamp of a technology migration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromStack
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} migrationId
 * @param {ActionParam.PrimitiveType<"string">} toStack
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMigrationStatus extends ActionDefinition<recordMigrationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMigrationStatus';
    description: 'Update the completion status and timestamp of a technology migration.';
    displayName: '移行状態を記録する';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMigrationStatus.ParamsDefinition;
    rid: 'ri.action.record-migration-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-migration-status';

    signatures: recordMigrationStatus.Signatures;
  };
  apiName: 'recordMigrationStatus';
  type: 'action';
  unsanitizedApiName: 'record-migration-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMigrationStatus: recordMigrationStatus = {
  apiName: 'recordMigrationStatus',
  type: 'action',
  unsanitizedApiName: 'record-migration-status',
  osdkMetadata: $osdkMetadata,
};
