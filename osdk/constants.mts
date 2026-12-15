export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kareyanagi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kareyanagi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kareyanagiappview" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKareyanagi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kareyanagi Appview Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kareyanagi appview — a ClojureScript Cloudflare Worker that routes, renders, and serves a single public-facing page, with dual identity claims (mold-eradication IoT platform vs wholes" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kareyanagi-appview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppviewPage": "pageId",
  "IdentityClaim": "claimId",
  "SourceModule": "moduleId",
  "DeployArtifact": "artifactId",
  "VerificationCheck": "checkId",
  "MigrationRecord": "migrationId"
} as const;
export const ACTION_BINDINGS = {
  "pin-identity-claim": {
    "objectType": "IdentityClaim",
    "primaryKey": "claimId"
  },
  "compile-source-module": {
    "objectType": "SourceModule",
    "primaryKey": "moduleId"
  },
  "run-verification-check": {
    "objectType": "VerificationCheck",
    "primaryKey": "checkId"
  },
  "deploy-artifact": {
    "objectType": "DeployArtifact",
    "primaryKey": "artifactId"
  },
  "record-migration-status": {
    "objectType": "MigrationRecord",
    "primaryKey": "migrationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
