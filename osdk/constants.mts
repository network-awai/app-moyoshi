export const REPO_FULL_NAME = "network-awai/app-moyoshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-moyoshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.moyoshiconvening" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMoyoshi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Moyoshi Convening Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the moyoshi convening actor that proposes gatherings, mints validated social-capital ties (kizuna), and records consent-bound settlement evidence across the AWAI human-network pl" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "moyoshiConveningToRepositoryAnchor",
    "fromObject": "Gathering",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "moyoshiConveningToCanonicalParent",
    "fromObject": "Gathering",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/moyoshi-convening-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Gathering": "entityId",
  "KizunaTie": "entityId",
  "MeshNode": "entityId",
  "ConsentEvidence": "entityId",
  "SettlementRecord": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-mesh-node": {
    "objectType": "MeshNode",
    "primaryKey": "entityId"
  },
  "propose-gathering": {
    "objectType": "Gathering",
    "primaryKey": "entityId"
  },
  "mint-kizuna-tie": {
    "objectType": "KizunaTie",
    "primaryKey": "entityId"
  },
  "revoke-consent-evidence": {
    "objectType": "ConsentEvidence",
    "primaryKey": "entityId"
  },
  "settle-social-capital": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
