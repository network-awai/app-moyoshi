<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-moyoshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-moyoshi-v1`
- **Display Name**: Moyoshi Convening Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `moyoshiConveningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `moyoshiConveningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Gathering` (PK: `entityId`) — A proposed or confirmed social event convened by the moyoshi actor, carrying openness, accessibility, and sybil-resistance metadata.
- `KizunaTie` (PK: `entityId`) — A validated social-capital bond between mesh nodes, minted through the kizuna ingest pipeline with fragility-in and settlement-baseline semantics.
- `MeshNode` (PK: `entityId`) — A registered participant node in the AWAI human-network mesh, tracked for identity, consent posture, and social-capital balance.
- `ConsentEvidence` (PK: `entityId`) — A content-addressed record of consent evidence bound to a mesh node and a specific action or gathering participation.
- `SettlementRecord` (PK: `entityId`) — A record of social-capital settlement between mesh nodes, including decay-window accounting and validated tie contributions.
- `SocialPost` (PK: `entityId`) — A content-addressed social post published through the moyoshi actor, tracked through its state machine for lifecycle governance.
