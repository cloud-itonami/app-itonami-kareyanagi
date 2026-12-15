import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kareyanagi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAppviewPage = defineObject({
  apiName: "AppviewPage",
  displayName: "公開ページ",
  pluralDisplayName: "公開ページs",
  description: "The single public-facing page rendered by the kareyanagi appview, described by wrangler vars and hiccup view code.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    routePath: str(),
    renderedAt: ts(),
    isPublic: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "名乗り",
  pluralDisplayName: "名乗りs",
  description: "A declared identity (name, nanoid, category) that the repository asserts, tracked for conflict resolution.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    claimName: str(),
    nanoid: str(),
    sourceFile: str(),
    isActive: bool(),
    declaredAt: ts(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceModule = defineObject({
  apiName: "SourceModule",
  displayName: "ソースモジュール",
  pluralDisplayName: "ソースモジュールs",
  description: "A ClojureScript source module (.cljc or .cljk) in the src tree, with its layer role and testability status.",
  primaryKeyPropertyApiName: "moduleId",
  titlePropertyApiName: "moduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moduleId: str(),
    filePath: str(),
    layerRole: str(),
    isTestable: bool(),
    compiledAt: ts(),
    pageId: str(),
    migrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeployArtifact = defineObject({
  apiName: "DeployArtifact",
  displayName: "デプロイ成果物",
  pluralDisplayName: "デプロイ成果物s",
  description: "A deployable artifact (e.g. dist/worker.js) referenced by wrangler configuration.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactPath: str(),
    buildTarget: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    moduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "検証チェック",
  pluralDisplayName: "検証チェックs",
  description: "A documentation or tree-structure verification performed by scripts like verify-docs-claims.cljk.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkScript: str(),
    pinnedStrings: int(),
    lastRunAt: ts(),
    passed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "移行記録",
  pluralDisplayName: "移行記録s",
  description: "A record of a technology migration (e.g. TypeScript/Svelte to ClojureScript per ADR-0001).",
  primaryKeyPropertyApiName: "migrationId",
  titlePropertyApiName: "migrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    migrationId: str(),
    adrId: str(),
    fromStack: str(),
    toStack: str(),
    completedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPageRendersModule = defineLink({
  apiName: "pageRendersModule",
  one: {
    object: objAppviewPage,
    metadata: {
      apiName: "renderedModules",
      displayName: "renderedModules",
      pluralDisplayName: "renderedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceModule,
    metadata: {
      apiName: "renderedByPage",
      displayName: "renderedByPage",
      pluralDisplayName: "renderedByPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkIdentityClaimedOnPage = defineLink({
  apiName: "identityClaimedOnPage",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "claimedPages",
      displayName: "claimedPages",
      pluralDisplayName: "claimedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPage,
    metadata: {
      apiName: "claimingPage",
      displayName: "claimingPage",
      pluralDisplayName: "claimingPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkModuleCompilesToArtifact = defineLink({
  apiName: "moduleCompilesToArtifact",
  one: {
    object: objSourceModule,
    metadata: {
      apiName: "compiledArtifacts",
      displayName: "compiledArtifacts",
      pluralDisplayName: "compiledArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployArtifact,
    metadata: {
      apiName: "compiledFromModule",
      displayName: "compiledFromModule",
      pluralDisplayName: "compiledFromModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "moduleId",
});

export const linkCheckVerifiesClaim = defineLink({
  apiName: "checkVerifiesClaim",
  one: {
    object: objVerificationCheck,
    metadata: {
      apiName: "verifiedClaims",
      displayName: "verifiedClaims",
      pluralDisplayName: "verifiedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "verifyingCheck",
      displayName: "verifyingCheck",
      pluralDisplayName: "verifyingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkMigrationCoversModule = defineLink({
  apiName: "migrationCoversModule",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "coveredModules",
      displayName: "coveredModules",
      pluralDisplayName: "coveredModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceModule,
    metadata: {
      apiName: "coveredByMigration",
      displayName: "coveredByMigration",
      pluralDisplayName: "coveredByMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "migrationId",
});

export const actionPinIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "pin-identity-claim",
  displayName: "名乗りを固定する",
  description: "Pin an identity claim's name and nanoid strings so that silent rewrites cause verification failure.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    claimName: reqStr(),
    nanoid: reqStr(),
    sourceFile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileSourceModule = defineCreateObjectAction({
  objectType: objSourceModule,
  apiName: "compile-source-module",
  displayName: "ソースモジュールをコンパイルする",
  description: "Trigger shadow-cljs compilation of a source module to produce a deployable artifact.",
  status: "active",
  parameterConfiguration: {
    moduleId: reqStr(),
    filePath: reqStr(),
    layerRole: reqStr(),
    isTestable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunVerificationCheck = defineCreateObjectAction({
  objectType: objVerificationCheck,
  apiName: "run-verification-check",
  displayName: "検証チェックを実行する",
  description: "Execute a verification script (e.g. verify-docs-claims.cljk) against the current repository tree.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkScript: reqStr(),
    pinnedStrings: reqInt(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployArtifact = defineCreateObjectAction({
  objectType: objDeployArtifact,
  apiName: "deploy-artifact",
  displayName: "成果物をデプロイする",
  description: "Deploy a compiled artifact to the Cloudflare Worker runtime.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactPath: reqStr(),
    buildTarget: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMigrationStatus = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "record-migration-status",
  displayName: "移行状態を記録する",
  description: "Update the completion status and timestamp of a technology migration.",
  status: "active",
  parameterConfiguration: {
    migrationId: reqStr(),
    adrId: reqStr(),
    fromStack: reqStr(),
    toStack: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
