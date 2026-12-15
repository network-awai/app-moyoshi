import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeGathering {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessibilityNotes: {
      displayName: 'AccessibilityNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heldAt: {
      displayName: 'HeldAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isSybilResistant: {
      displayName: 'IsSybilResistant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    opennessScore: {
      displayName: 'OpennessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    title: {
      displayName: 'Title';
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
   * Creates a new gathering proposal, sealed against engagement-optimization drift and requiring openness and sybil-resistance metadata.
   */
  export interface Params {
    readonly accessibilityNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heldAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isSybilResistant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly opennessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new gathering proposal, sealed against engagement-optimization drift and requiring openness and sybil-resistance metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeGathering.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeGathering.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new gathering proposal, sealed against engagement-optimization drift and requiring openness and sybil-resistance metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [accessibilityNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} heldAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isSybilResistant]
 * @param {ActionParam.PrimitiveType<"double">} [opennessScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeGathering extends ActionDefinition<proposeGathering.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeGathering';
    description: 'Creates a new gathering proposal, sealed against engagement-optimization drift and requiring openness and sybil-resistance metadata.';
    displayName: 'Propose Gathering';
    modifiedEntities: {
      Gathering: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeGathering.ParamsDefinition;
    rid: 'ri.action.propose-gathering';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-gathering';

    signatures: proposeGathering.Signatures;
  };
  apiName: 'proposeGathering';
  type: 'action';
  unsanitizedApiName: 'propose-gathering';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeGathering: proposeGathering = {
  apiName: 'proposeGathering',
  type: 'action',
  unsanitizedApiName: 'propose-gathering',
  osdkMetadata: $osdkMetadata,
};
