import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeConsentEvidence {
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
    giverId: {
      displayName: 'GiverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scope: {
      displayName: 'Scope';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Revokes a previously granted consent evidence artifact, cascading to invalidate associated kizuna ties.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly giverId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes a previously granted consent evidence artifact, cascading to invalidate associated kizuna ties.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeConsentEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeConsentEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes a previously granted consent evidence artifact, cascading to invalidate associated kizuna ties.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} giverId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} scope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeConsentEvidence extends ActionDefinition<revokeConsentEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeConsentEvidence';
    description: 'Revokes a previously granted consent evidence artifact, cascading to invalidate associated kizuna ties.';
    displayName: 'Revoke Consent Evidence';
    modifiedEntities: {
      ConsentEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeConsentEvidence.ParamsDefinition;
    rid: 'ri.action.revoke-consent-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-consent-evidence';

    signatures: revokeConsentEvidence.Signatures;
  };
  apiName: 'revokeConsentEvidence';
  type: 'action';
  unsanitizedApiName: 'revoke-consent-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeConsentEvidence: revokeConsentEvidence = {
  apiName: 'revokeConsentEvidence',
  type: 'action',
  unsanitizedApiName: 'revoke-consent-evidence',
  osdkMetadata: $osdkMetadata,
};
