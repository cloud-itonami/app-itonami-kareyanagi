import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceModule = defineObject({
  apiName: "SourceModule",
  displayName: "Source Module",
  pluralDisplayName: "Source Modules",
  description: "A ClojureScript or Clojure source file within the kareyanagi repository that participates in the build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    isTestable: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeployArtifact = defineObject({
  apiName: "DeployArtifact",
  displayName: "Deploy Artifact",
  pluralDisplayName: "Deploy Artifacts",
  description: "A build output artifact produced by shadow-cljs or wrangler that is eligible for deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildTarget: str(),
    buildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A pinned identity assertion (nanoid, display name) that the repository or its deployed surface claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nanoid: str(),
    displayName: str(),
    sourceOrigin: str(),
    isPinned: bool(),
    pinnedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a runtime or framework migration event tracked in the ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    fromRuntime: str(),
    toRuntime: str(),
    status: str(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationCheck = defineObject({
  apiName: "VerificationCheck",
  displayName: "Verification Check",
  pluralDisplayName: "Verification Checks",
  description: "An automated verification assertion run by scripts such as verify-docs-claims.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    digestMatch: bool(),
    runTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewPage = defineObject({
  apiName: "AppviewPage",
  displayName: "Appview Page",
  pluralDisplayName: "Appview Pages",
  description: "A rendered public-facing page served by the kareyanagi worker, identified by route and view module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    viewModule: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceModuleProducesArtifact = defineLink({
  apiName: "sourceModuleProducesArtifact",
  one: {
    object: objSourceModule,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployArtifact,
    metadata: {
      apiName: "sourceModules",
      displayName: "sourceModules",
      pluralDisplayName: "sourceModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeployArtifactServesPage = defineLink({
  apiName: "deployArtifactServesPage",
  one: {
    object: objDeployArtifact,
    metadata: {
      apiName: "servedPages",
      displayName: "servedPages",
      pluralDisplayName: "servedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewPage,
    metadata: {
      apiName: "servingArtifact",
      displayName: "servingArtifact",
      pluralDisplayName: "servingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityClaimGovernsArtifact = defineLink({
  apiName: "identityClaimGovernsArtifact",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployArtifact,
    metadata: {
      apiName: "governingClaim",
      displayName: "governingClaim",
      pluralDisplayName: "governingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordCoversModule = defineLink({
  apiName: "migrationRecordCoversModule",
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
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationCheckValidatesArtifact = defineLink({
  apiName: "verificationCheckValidatesArtifact",
  one: {
    object: objVerificationCheck,
    metadata: {
      apiName: "validatedArtifacts",
      displayName: "validatedArtifacts",
      pluralDisplayName: "validatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployArtifact,
    metadata: {
      apiName: "validatingCheck",
      displayName: "validatingCheck",
      pluralDisplayName: "validatingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kareyanagiAppviewToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kareyanagiAppviewGovernedRecords",
      displayName: "kareyanagiAppviewGovernedRecords",
      pluralDisplayName: "kareyanagiAppviewGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceModule,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kareyanagiAppviewToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kareyanagiAppviewDomainItems",
      displayName: "kareyanagiAppviewDomainItems",
      pluralDisplayName: "kareyanagiAppviewDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceModule,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCompileSourceModule = defineCreateObjectAction({
  objectType: objSourceModule,
  apiName: "compile-source-module",
  displayName: "Compile Source Module",
  description: "Trigger compilation of a source module through shadow-cljs and produce a deploy artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    language: reqStr(),
    isTestable: reqBool(),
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
  displayName: "Deploy Artifact",
  description: "Deploy a validated artifact to the wrangler edge runtime.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    buildTarget: reqStr(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinIdentityClaim = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "pin-identity-claim",
  displayName: "Pin Identity Claim",
  description: "Pin an identity claim so that verification checks can assert its stability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nanoid: reqStr(),
    displayName: reqStr(),
    sourceOrigin: reqStr(),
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
  displayName: "Record Migration Status",
  description: "Update the status of an in-progress or completed migration record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    fromRuntime: reqStr(),
    toRuntime: reqStr(),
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
  displayName: "Run Verification Check",
  description: "Execute a verification assertion (e.g. verify-docs-claims) against the current tree.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    digestMatch: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
