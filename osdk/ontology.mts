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
  description: "Common governed interface for network-awai/app-moyoshi under ADR-2608130100 and ADR-0093.",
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

export const objGathering = defineObject({
  apiName: "Gathering",
  displayName: "Gathering (催し)",
  pluralDisplayName: "Gathering (催し)s",
  description: "A proposed or held social gathering convened by the moyoshi actor, sealed against engagement-optimization drift.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    proposedAt: ts(),
    heldAt: ts(),
    opennessScore: dbl(),
    isSybilResistant: bool(),
    accessibilityNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKizunaTie = defineObject({
  apiName: "KizunaTie",
  displayName: "Kizuna Tie (絆)",
  pluralDisplayName: "Kizuna Tie (絆)s",
  description: "A validated social-capital tie between two participants, denominated in consent-bound evidence minted by the moyoshi actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantAid: str(),
    participantBid: str(),
    socialCapitalAmount: dbl(),
    fragilityIndex: dbl(),
    settledAt: ts(),
    isConsentBound: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record (精算)",
  pluralDisplayName: "Settlement Record (精算)s",
  description: "An immutable record of social-capital settlement within the decay window, forming part of the content-addressed commit DAG.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commitDagHash: str(),
    settledCapital: dbl(),
    decayWindowStart: ts(),
    decayWindowEnd: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentEvidence = defineObject({
  apiName: "ConsentEvidence",
  displayName: "Consent Evidence (同意)",
  pluralDisplayName: "Consent Evidence (同意)s",
  description: "A consent-bound evidence artifact minted by moyoshi, gating social-capital minting and tie validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    giverId: str(),
    grantedAt: ts(),
    scope: str(),
    isRevoked: bool(),
    revokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshNode = defineObject({
  apiName: "MeshNode",
  displayName: "Mesh Node (網)",
  pluralDisplayName: "Mesh Node (網)s",
  description: "A node in the actor mesh representing a connected service or participant endpoint, managed via the mesh method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    placementZone: str(),
    tier: str(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post (社交)",
  pluralDisplayName: "Social Post (社交)s",
  description: "A state-machine-governed social post artifact produced by the moyoshi actor, subject to charter constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentHash: str(),
    stateMachineState: str(),
    publishedAt: ts(),
    charterCompliant: bool(),
    engagementOptimized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGatheringHasKizunaTie = defineLink({
  apiName: "gatheringHasKizunaTie",
  one: {
    object: objGathering,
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
      apiName: "gathering",
      displayName: "gathering",
      pluralDisplayName: "gathering",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKizunaTieHasConsentEvidence = defineLink({
  apiName: "kizunaTieHasConsentEvidence",
  one: {
    object: objKizunaTie,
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
      apiName: "kizunaTie",
      displayName: "kizunaTie",
      pluralDisplayName: "kizunaTie",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementRecordCoversKizunaTie = defineLink({
  apiName: "settlementRecordCoversKizunaTie",
  one: {
    object: objSettlementRecord,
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
      apiName: "settlementRecord",
      displayName: "settlementRecord",
      pluralDisplayName: "settlementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshNodeHostsGathering = defineLink({
  apiName: "meshNodeHostsGathering",
  one: {
    object: objMeshNode,
    metadata: {
      apiName: "gatherings",
      displayName: "gatherings",
      pluralDisplayName: "gatherings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGathering,
    metadata: {
      apiName: "meshNode",
      displayName: "meshNode",
      pluralDisplayName: "meshNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostReferencesGathering = defineLink({
  apiName: "socialPostReferencesGathering",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "gatherings",
      displayName: "gatherings",
      pluralDisplayName: "gatherings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGathering,
    metadata: {
      apiName: "socialPost",
      displayName: "socialPost",
      pluralDisplayName: "socialPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeGathering = defineCreateObjectAction({
  objectType: objGathering,
  apiName: "propose-gathering",
  displayName: "Propose Gathering",
  description: "Creates a new gathering proposal, sealed against engagement-optimization drift and requiring openness and sybil-resistance metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    proposedAt: reqTs(),
    heldAt: reqTs(),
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
  description: "Mints a validated social-capital tie between two participants, requiring consent-bound evidence and fragility-in baseline from kizuna ingest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantAid: reqStr(),
    participantBid: reqStr(),
    socialCapitalAmount: reqDbl(),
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
  description: "Initiates settlement of accumulated social capital within the decay window, producing a content-addressed commit DAG entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitDagHash: reqStr(),
    settledCapital: reqDbl(),
    decayWindowStart: reqTs(),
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
  description: "Revokes a previously granted consent evidence artifact, cascading to invalidate associated kizuna ties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    giverId: reqStr(),
    grantedAt: reqTs(),
    scope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMeshNode = defineCreateObjectAction({
  objectType: objMeshNode,
  apiName: "register-mesh-node",
  displayName: "Register Mesh Node",
  description: "Registers a new node in the actor mesh with placement zone and tier requirements per the kotoba.app configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    placementZone: reqStr(),
    tier: reqStr(),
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
  description: "Transitions a social post through its state machine to published state, enforcing charter compliance and forbidding engagement optimization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentHash: reqStr(),
    stateMachineState: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
