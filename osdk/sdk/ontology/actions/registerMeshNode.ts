import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMeshNode {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeLabel: {
      displayName: 'NodeLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placementZone: {
      displayName: 'PlacementZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tier: {
      displayName: 'Tier';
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
   * Registers a new node in the actor mesh with placement zone and tier requirements per the kotoba.app configuration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeLabel: ActionParam.PrimitiveType<'string'>;

    readonly placementZone: ActionParam.PrimitiveType<'string'>;

    readonly tier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new node in the actor mesh with placement zone and tier requirements per the kotoba.app configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMeshNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMeshNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new node in the actor mesh with placement zone and tier requirements per the kotoba.app configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeLabel
 * @param {ActionParam.PrimitiveType<"string">} placementZone
 * @param {ActionParam.PrimitiveType<"string">} tier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMeshNode extends ActionDefinition<registerMeshNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMeshNode';
    description: 'Registers a new node in the actor mesh with placement zone and tier requirements per the kotoba.app configuration.';
    displayName: 'Register Mesh Node';
    modifiedEntities: {
      MeshNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMeshNode.ParamsDefinition;
    rid: 'ri.action.register-mesh-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-mesh-node';

    signatures: registerMeshNode.Signatures;
  };
  apiName: 'registerMeshNode';
  type: 'action';
  unsanitizedApiName: 'register-mesh-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMeshNode: registerMeshNode = {
  apiName: 'registerMeshNode',
  type: 'action',
  unsanitizedApiName: 'register-mesh-node',
  osdkMetadata: $osdkMetadata,
};
