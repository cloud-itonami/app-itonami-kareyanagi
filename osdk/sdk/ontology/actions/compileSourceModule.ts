import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileSourceModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledAt: {
      displayName: 'CompiledAt';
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
    filePath: {
      displayName: 'FilePath';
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
    isTestable: {
      displayName: 'IsTestable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    layerRole: {
      displayName: 'LayerRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    migrationId: {
      displayName: 'MigrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    moduleId: {
      displayName: 'ModuleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageId: {
      displayName: 'PageId';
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
   * Trigger shadow-cljs compilation of a source module to produce a deployable artifact.
   */
  export interface Params {
    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTestable: ActionParam.PrimitiveType<'boolean'>;

    readonly layerRole: ActionParam.PrimitiveType<'string'>;

    readonly migrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly moduleId: ActionParam.PrimitiveType<'string'>;

    readonly pageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger shadow-cljs compilation of a source module to produce a deployable artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileSourceModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileSourceModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger shadow-cljs compilation of a source module to produce a deployable artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isTestable
 * @param {ActionParam.PrimitiveType<"string">} layerRole
 * @param {ActionParam.PrimitiveType<"string">} [migrationId]
 * @param {ActionParam.PrimitiveType<"string">} moduleId
 * @param {ActionParam.PrimitiveType<"string">} [pageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileSourceModule extends ActionDefinition<compileSourceModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileSourceModule';
    description: 'Trigger shadow-cljs compilation of a source module to produce a deployable artifact.';
    displayName: 'ソースモジュールをコンパイルする';
    modifiedEntities: {
      SourceModule: {
        created: true;
        modified: false;
      };
    };
    parameters: compileSourceModule.ParamsDefinition;
    rid: 'ri.action.compile-source-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-source-module';

    signatures: compileSourceModule.Signatures;
  };
  apiName: 'compileSourceModule';
  type: 'action';
  unsanitizedApiName: 'compile-source-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileSourceModule: compileSourceModule = {
  apiName: 'compileSourceModule',
  type: 'action',
  unsanitizedApiName: 'compile-source-module',
  osdkMetadata: $osdkMetadata,
};
