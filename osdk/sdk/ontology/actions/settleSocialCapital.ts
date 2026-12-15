import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleSocialCapital {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitDagHash: {
      displayName: 'CommitDagHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decayWindowEnd: {
      displayName: 'DecayWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decayWindowStart: {
      displayName: 'DecayWindowStart';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settledCapital: {
      displayName: 'SettledCapital';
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
   * Initiates settlement of accumulated social capital within the decay window, producing a content-addressed commit DAG entry.
   */
  export interface Params {
    readonly commitDagHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decayWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decayWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settledCapital: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates settlement of accumulated social capital within the decay window, producing a content-addressed commit DAG entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleSocialCapital.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleSocialCapital.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates settlement of accumulated social capital within the decay window, producing a content-addressed commit DAG entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commitDagHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decayWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} decayWindowStart
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"double">} settledCapital
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleSocialCapital extends ActionDefinition<settleSocialCapital.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleSocialCapital';
    description: 'Initiates settlement of accumulated social capital within the decay window, producing a content-addressed commit DAG entry.';
    displayName: 'Settle Social Capital';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: settleSocialCapital.ParamsDefinition;
    rid: 'ri.action.settle-social-capital';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-social-capital';

    signatures: settleSocialCapital.Signatures;
  };
  apiName: 'settleSocialCapital';
  type: 'action';
  unsanitizedApiName: 'settle-social-capital';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleSocialCapital: settleSocialCapital = {
  apiName: 'settleSocialCapital',
  type: 'action',
  unsanitizedApiName: 'settle-social-capital',
  osdkMetadata: $osdkMetadata,
};
