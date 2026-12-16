<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kareyanagi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kareyanagi-v1`
- **Display Name**: Kareyanagi Appview Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kareyanagiAppviewToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kareyanagiAppviewToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SourceModule` (PK: `entityId`) — A ClojureScript or Clojure source file within the kareyanagi repository that participates in the build pipeline.
- `DeployArtifact` (PK: `entityId`) — A build output artifact produced by shadow-cljs or wrangler that is eligible for deployment.
- `IdentityClaim` (PK: `entityId`) — A pinned identity assertion (nanoid, display name) that the repository or its deployed surface claims.
- `MigrationRecord` (PK: `entityId`) — A record of a runtime or framework migration event tracked in the ontology.
- `VerificationCheck` (PK: `entityId`) — An automated verification assertion run by scripts such as verify-docs-claims.cljk.
- `AppviewPage` (PK: `entityId`) — A rendered public-facing page served by the kareyanagi worker, identified by route and view module.
