import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  containerProviderTypeSchema,
  type ContainerProviderType,
} from "../models/container-provider-type.js";
import {
  createVirtualClusterResponseSchema,
  type CreateVirtualClusterResponse,
} from "../models/create-virtual-cluster-response.js";
import {
  deleteVirtualClusterResponseSchema,
  type DeleteVirtualClusterResponse,
} from "../models/delete-virtual-cluster-response.js";
import {
  describeVirtualClusterResponseSchema,
  type DescribeVirtualClusterResponse,
} from "../models/describe-virtual-cluster-response.js";
import {
  eksRequestThrottledExceptionSchema,
  type EksRequestThrottledException,
} from "../models/eks-request-throttled-exception.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
import {
  listVirtualClustersResponseSchema,
  type ListVirtualClustersResponse,
} from "../models/list-virtual-clusters-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  stateListVirtualClustersSchema,
  type StateListVirtualClusters,
} from "../models/state-list-virtual-clusters.js";
import {
  updateVirtualClusterResponseSchema,
  type UpdateVirtualClusterResponse,
} from "../models/update-virtual-cluster-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  virtualclustersRequestUpdateVirtualClusterSchema,
  type VirtualclustersRequestUpdateVirtualCluster,
} from "../models/virtualclusters-request-update-virtual-cluster.js";
import {
  virtualclustersRequestSchema,
  type VirtualclustersRequest,
} from "../models/virtualclusters-request.js";
import type { Servers } from "../servers.js";

export class VirtualClusters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Virtual Cluster
   *
   * @remarks
   * Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can
   * create, update, describe, list and delete virtual clusters. They do not consume any additional
   * resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given
   * this relationship, you can model virtual clusters the same way you model Kubernetes namespaces
   * to meet your requirements.
   *
   * @returns Success
   *
   * @throws {@link VirtualClusters.CreateVirtualClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createVirtualCluster(
    request: VirtualClusters.CreateVirtualClusterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateVirtualClusterResponse, VirtualClusters.CreateVirtualClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/virtualclusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => virtualclustersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVirtualClusterResponseSchema },
        errorFactory: VirtualClusters.CreateVirtualClusterError,
      },
      options,
    );
  }

  /**
   * Delete Virtual Cluster
   *
   * @remarks
   * Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can
   * create, update, describe, list and delete virtual clusters. They do not consume any additional
   * resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given
   * this relationship, you can model virtual clusters the same way you model Kubernetes namespaces
   * to meet your requirements.
   *
   * @returns Success
   *
   * @throws {@link VirtualClusters.DeleteVirtualClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteVirtualCluster(
    request: VirtualClusters.DeleteVirtualClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteVirtualClusterResponse, VirtualClusters.DeleteVirtualClusterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/virtualclusters/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteVirtualClusterResponseSchema },
        errorFactory: VirtualClusters.DeleteVirtualClusterError,
      },
      options,
    );
  }

  /**
   * Describe Virtual Cluster
   *
   * @remarks
   * Displays detailed information about a specified virtual cluster. Virtual cluster is a managed
   * entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual
   * clusters. They do not consume any additional resource in your system. A single virtual cluster
   * maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters
   * the same way you model Kubernetes namespaces to meet your requirements.
   *
   * @returns Success
   *
   * @throws {@link VirtualClusters.DescribeVirtualClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeVirtualCluster(
    request: VirtualClusters.DescribeVirtualClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeVirtualClusterResponse, VirtualClusters.DescribeVirtualClusterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/virtualclusters/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeVirtualClusterResponseSchema },
        errorFactory: VirtualClusters.DescribeVirtualClusterError,
      },
      options,
    );
  }

  /**
   * List Virtual Clusters
   *
   * @remarks
   * Lists information about the specified virtual cluster. Virtual cluster is a managed entity on
   * Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do
   * not consume any additional resource in your system. A single virtual cluster maps to a single
   * Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you
   * model Kubernetes namespaces to meet your requirements.
   *
   * @returns Success
   *
   * @throws {@link VirtualClusters.ListVirtualClustersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listVirtualClusters(
    request: VirtualClusters.ListVirtualClustersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListVirtualClustersResponse, VirtualClusters.ListVirtualClustersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/virtualclusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "containerProviderId", value: request.containerProviderId, schema: s.optional(s.string()) },
          {
            name: "containerProviderType",
            value: request.containerProviderType,
            schema: s.optional(s.lazy(() => containerProviderTypeSchema)),
          },
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          {
            name: "states",
            value: request.states,
            schema: s.optional(s.array(s.lazy(() => stateListVirtualClustersSchema))),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "eksAccessEntryIntegrated",
            value: request.eksAccessEntryIntegrated,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVirtualClustersResponseSchema },
        errorFactory: VirtualClusters.ListVirtualClustersError,
      },
      options,
    );
  }

  /**
   * Update Virtual Cluster
   *
   * @remarks
   * Updates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can
   * create, update, describe, list and delete virtual clusters. They do not consume any additional
   * resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given
   * this relationship, you can model virtual clusters the same way you model Kubernetes namespaces
   * to meet your requirements.
   *
   * @returns Success
   *
   * @throws {@link VirtualClusters.UpdateVirtualClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateVirtualCluster(
    request: VirtualClusters.UpdateVirtualClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateVirtualClusterResponse, VirtualClusters.UpdateVirtualClusterError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/virtualclusters/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => virtualclustersRequestUpdateVirtualClusterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVirtualClusterResponseSchema },
        errorFactory: VirtualClusters.UpdateVirtualClusterError,
      },
      options,
    );
  }
}

export namespace VirtualClusters {
  export type CreateVirtualClusterRequest = {
    body?: VirtualclustersRequest;
  };

  export class CreateVirtualClusterError extends ApiError {
    declare readonly payload:
      | Declared<"eksRequestThrottledException", EksRequestThrottledException>
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateVirtualClusterError> = [
      {
        on: 429,
        kind: "eksRequestThrottledException",
        decode: { kind: "json", schema: eksRequestThrottledExceptionSchema },
      },
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteVirtualClusterRequest = {
    /** The ID of the virtual cluster that will be deleted. */
    id: string;
  };

  export class DeleteVirtualClusterError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVirtualClusterError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeVirtualClusterRequest = {
    /** The ID of the virtual cluster that will be described. */
    id: string;
  };

  export class DescribeVirtualClusterError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVirtualClusterError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ListVirtualClustersRequest = {
    /** The container provider ID of the virtual cluster. */
    containerProviderId?: string;
    /**
     * The container provider type of the virtual cluster. Amazon EKS is the only supported type as
     * of now.
     */
    containerProviderType?: ContainerProviderType;
    /** The date and time after which the virtual clusters are created. */
    createdAfter?: Date;
    /** The date and time before which the virtual clusters are created. */
    createdBefore?: Date;
    /** The states of the requested virtual clusters. */
    states?: StateListVirtualClusters[];
    /** The maximum number of virtual clusters that can be listed. */
    maxResults?: number;
    /** The token for the next set of virtual clusters to return. */
    nextToken?: string;
    /**
     * Optional Boolean that specifies whether the operation should return the virtual clusters that
     * have the access entry integration enabled or disabled. If not specified, the operation
     * returns all applicable virtual clusters.
     */
    eksAccessEntryIntegrated?: boolean;
  };

  export class ListVirtualClustersError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVirtualClustersError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateVirtualClusterRequest = {
    /** The ID of the virtual cluster to update. */
    id: string;
    body?: VirtualclustersRequestUpdateVirtualCluster;
  };

  export class UpdateVirtualClusterError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVirtualClusterError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }
}
