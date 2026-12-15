export const REPO_FULL_NAME = "network-awai/app-moyoshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-moyoshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.moyoshiconvening" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMoyoshi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Moyoshi Convening Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the moyoshi convening actor that proposes gatherings, records consent-bound social-capital evidence, and settles validated kizuna ties." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SettlementRecord": "entityId",
  "ConsentEvidence": "entityId",
  "MeshNode": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-gathering": {
    "objectType": "Gathering",
    "primaryKey": "entityId"
  },
  "mint-kizuna-tie": {
    "objectType": "KizunaTie",
    "primaryKey": "entityId"
  },
  "settle-social-capital": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "revoke-consent-evidence": {
    "objectType": "ConsentEvidence",
    "primaryKey": "entityId"
  },
  "register-mesh-node": {
    "objectType": "MeshNode",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
