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

export const objGathering = defineObject({
  apiName: "Gathering",
  displayName: "Gathering",
  pluralDisplayName: "Gatherings",
  description: "A proposed or confirmed social event convened by the moyoshi actor, carrying openness, accessibility, and sybil-resistance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    scheduledAt: ts(),
    opennessLevel: str(),
    accessibilityNotes: str(),
    sybilResistanceScore: dbl(),
    isConfirmed: bool(),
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

export const objKizunaTie = defineObject({
  apiName: "KizunaTie",
  displayName: "Kizuna Tie",
  pluralDisplayName: "Kizuna Ties",
  description: "A validated social-capital bond between mesh nodes, minted through the kizuna ingest pipeline with fragility-in and settlement-baseline semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fragilityScore: dbl(),
    settlementBaseline: dbl(),
    mintedAt: ts(),
    isActive: bool(),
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

export const objMeshNode = defineObject({
  apiName: "MeshNode",
  displayName: "Mesh Node",
  pluralDisplayName: "Mesh Nodes",
  description: "A registered participant node in the AWAI human-network mesh, tracked for identity, consent posture, and social-capital balance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    registeredAt: ts(),
    socialCapitalBalance: dbl(),
    consentStatus: str(),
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

export const objConsentEvidence = defineObject({
  apiName: "ConsentEvidence",
  displayName: "Consent Evidence",
  pluralDisplayName: "Consent Evidences",
  description: "A content-addressed record of consent evidence bound to a mesh node and a specific action or gathering participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentAddress: str(),
    capturedAt: ts(),
    isRevoked: bool(),
    revokedAt: ts(),
    scopeDescription: str(),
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

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A record of social-capital settlement between mesh nodes, including decay-window accounting and validated tie contributions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settledAmount: dbl(),
    settledAt: ts(),
    decayWindowDays: int(),
    isFinal: bool(),
    commitDagDigest: str(),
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

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A content-addressed social post published through the moyoshi actor, tracked through its state machine for lifecycle governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentDigest: str(),
    publishedAt: ts(),
    stateMachinePhase: str(),
    reachCount: int(),
    isArchived: bool(),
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

export const linkGatheringHasMeshNode = defineLink({
  apiName: "gatheringHasMeshNode",
  one: {
    object: objGathering,
    metadata: {
      apiName: "meshNodes",
      displayName: "meshNodes",
      pluralDisplayName: "meshNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshNode,
    metadata: {
      apiName: "gathering",
      displayName: "gathering",
      pluralDisplayName: "gathering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshNodeHasKizunaTie = defineLink({
  apiName: "meshNodeHasKizunaTie",
  one: {
    object: objMeshNode,
    metadata: {
      apiName: "kizunaTies",
      displayName: "kizunaTies",
      pluralDisplayName: "kizunaTies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKizunaTie,
    metadata: {
      apiName: "meshNode",
      displayName: "meshNode",
      pluralDisplayName: "meshNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshNodeHasConsentEvidence = defineLink({
  apiName: "meshNodeHasConsentEvidence",
  one: {
    object: objMeshNode,
    metadata: {
      apiName: "consentEvidences",
      displayName: "consentEvidences",
      pluralDisplayName: "consentEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentEvidence,
    metadata: {
      apiName: "meshNode",
      displayName: "meshNode",
      pluralDisplayName: "meshNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKizunaTieSettledBy = defineLink({
  apiName: "kizunaTieSettledBy",
  one: {
    object: objKizunaTie,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "kizunaTie",
      displayName: "kizunaTie",
      pluralDisplayName: "kizunaTie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshNodePublishedSocialPost = defineLink({
  apiName: "meshNodePublishedSocialPost",
  one: {
    object: objMeshNode,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "meshNode",
      displayName: "meshNode",
      pluralDisplayName: "meshNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "moyoshiConveningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "moyoshiConveningGovernedRecords",
      displayName: "moyoshiConveningGovernedRecords",
      pluralDisplayName: "moyoshiConveningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGathering,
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
  apiName: "moyoshiConveningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "moyoshiConveningDomainItems",
      displayName: "moyoshiConveningDomainItems",
      pluralDisplayName: "moyoshiConveningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGathering,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMeshNode = defineCreateObjectAction({
  objectType: objMeshNode,
  apiName: "register-mesh-node",
  displayName: "Register Mesh Node",
  description: "Registers a new participant node in the AWAI human-network mesh with initial consent posture and social-capital balance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    registeredAt: reqTs(),
    socialCapitalBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeGathering = defineCreateObjectAction({
  objectType: objGathering,
  apiName: "propose-gathering",
  displayName: "Propose Gathering",
  description: "Creates a new gathering proposal with openness, accessibility, and sybil-resistance metadata for convener review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    scheduledAt: reqTs(),
    opennessLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintKizunaTie = defineCreateObjectAction({
  objectType: objKizunaTie,
  apiName: "mint-kizuna-tie",
  displayName: "Mint Kizuna Tie",
  description: "Mints a validated social-capital tie between two mesh nodes through the kizuna ingest pipeline, computing fragility-in and settlement-baseline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fragilityScore: reqDbl(),
    settlementBaseline: reqDbl(),
    mintedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsentEvidence = defineCreateObjectAction({
  objectType: objConsentEvidence,
  apiName: "revoke-consent-evidence",
  displayName: "Revoke Consent Evidence",
  description: "Revokes a previously granted consent evidence record, updating the associated mesh node's consent status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentAddress: reqStr(),
    capturedAt: reqTs(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleSocialCapital = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "settle-social-capital",
  displayName: "Settle Social Capital",
  description: "Executes a social-capital settlement between mesh nodes, applying decay-window accounting and producing a content-addressed commit DAG digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settledAmount: reqDbl(),
    settledAt: reqTs(),
    decayWindowDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a content-addressed social post through the moyoshi actor state machine, tracking reach and lifecycle phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentDigest: reqStr(),
    publishedAt: reqTs(),
    stateMachinePhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
