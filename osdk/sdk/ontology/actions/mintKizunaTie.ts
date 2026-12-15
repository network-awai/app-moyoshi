import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintKizunaTie {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fragilityIndex: {
      displayName: 'FragilityIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConsentBound: {
      displayName: 'IsConsentBound';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    participantAid: {
      displayName: 'ParticipantAid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participantBid: {
      displayName: 'ParticipantBid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    socialCapitalAmount: {
      displayName: 'SocialCapitalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mints a validated social-capital tie between two participants, requiring consent-bound evidence and fragility-in baseline from kizuna ingest.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fragilityIndex?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsentBound?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly participantAid: ActionParam.PrimitiveType<'string'>;

    readonly participantBid: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly socialCapitalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mints a validated social-capital tie between two participants, requiring consent-bound evidence and fragility-in baseline from kizuna ingest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintKizunaTie.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintKizunaTie.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mints a validated social-capital tie between two participants, requiring consent-bound evidence and fragility-in baseline from kizuna ingest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fragilityIndex]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentBound]
 * @param {ActionParam.PrimitiveType<"string">} participantAid
 * @param {ActionParam.PrimitiveType<"string">} participantBid
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"double">} socialCapitalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintKizunaTie extends ActionDefinition<mintKizunaTie.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintKizunaTie';
    description: 'Mints a validated social-capital tie between two participants, requiring consent-bound evidence and fragility-in baseline from kizuna ingest.';
    displayName: 'Mint Kizuna Tie';
    modifiedEntities: {
      KizunaTie: {
        created: true;
        modified: false;
      };
    };
    parameters: mintKizunaTie.ParamsDefinition;
    rid: 'ri.action.mint-kizuna-tie';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-kizuna-tie';

    signatures: mintKizunaTie.Signatures;
  };
  apiName: 'mintKizunaTie';
  type: 'action';
  unsanitizedApiName: 'mint-kizuna-tie';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintKizunaTie: mintKizunaTie = {
  apiName: 'mintKizunaTie',
  type: 'action',
  unsanitizedApiName: 'mint-kizuna-tie',
  osdkMetadata: $osdkMetadata,
};
