import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AppviewPage } from './AppviewPage.js';
import type { DeployArtifact } from './DeployArtifact.js';
import type { MigrationRecord } from './MigrationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SourceModule {
  export type PropertyKeys =
    | 'compiledAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filePath'
    | 'governanceStatus'
    | 'isTestable'
    | 'layerRole'
    | 'migrationId'
    | 'moduleId'
    | 'pageId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly compiledArtifacts: DeployArtifact.ObjectSet;
    readonly coveredByMigration: $SingleLinkAccessor<MigrationRecord>;
    readonly renderedByPage: $SingleLinkAccessor<AppviewPage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompiledAt'
     */
    readonly compiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilePath'
     */
    readonly filePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsTestable'
     */
    readonly isTestable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LayerRole'
     */
    readonly layerRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MigrationId'
     */
    readonly migrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModuleId'
     */
    readonly moduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SourceModule, SourceModule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceModule.Props = keyof SourceModule.Props,
  > = $Osdk.Instance<SourceModule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceModule.Props = keyof SourceModule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceModule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceModule';
  primaryKeyApiName: 'moduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceModule.ObjectSet;
    props: SourceModule.Props;
    linksType: SourceModule.Links;
    strictProps: SourceModule.StrictProps;
    requiredProps: 'moduleId';
    apiName: 'SourceModule';
    description: 'A ClojureScript source module (.cljc or .cljk) in the src tree, with its layer role and testability status.';
    displayName: 'ソースモジュール';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      compiledArtifacts: $ObjectMetadata.Link<DeployArtifact, true>;
      coveredByMigration: $ObjectMetadata.Link<MigrationRecord, false>;
      renderedByPage: $ObjectMetadata.Link<AppviewPage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'moduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompiledAt'
       */
      compiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilePath'
       */
      filePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsTestable'
       */
      isTestable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LayerRole'
       */
      layerRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MigrationId'
       */
      migrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleId'
       */
      moduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SourceModule';
    status: 'ACTIVE';
    titleProperty: 'moduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceModule = {
  type: 'object',
  apiName: 'SourceModule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'moduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceModule',
  },
} satisfies SourceModule & { internalDoNotUseMetadata: { rid: string } } as SourceModule;
