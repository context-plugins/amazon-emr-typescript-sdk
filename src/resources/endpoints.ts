import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createManagedEndpointResponseSchema,
  type CreateManagedEndpointResponse,
} from "../models/create-managed-endpoint-response.js";
import {
  deleteManagedEndpointResponseSchema,
  type DeleteManagedEndpointResponse,
} from "../models/delete-managed-endpoint-response.js";
import {
  describeManagedEndpointResponseSchema,
  type DescribeManagedEndpointResponse,
} from "../models/describe-managed-endpoint-response.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
import {
  emrServerlessInternalServerExceptionSchema,
  type EmrServerlessInternalServerException,
} from "../models/emr-serverless-internal-server-exception.js";
import {
  emrServerlessResourceNotFoundExceptionSchema,
  type EmrServerlessResourceNotFoundException,
} from "../models/emr-serverless-resource-not-found-exception.js";
import {
  emrServerlessValidationExceptionSchema,
  type EmrServerlessValidationException,
} from "../models/emr-serverless-validation-exception.js";
import {
  getSessionEndpointResponseSchema,
  type GetSessionEndpointResponse,
} from "../models/get-session-endpoint-response.js";
import {
  listManagedEndpointsResponseSchema,
  type ListManagedEndpointsResponse,
} from "../models/list-managed-endpoints-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  stateListManagedEndpointsSchema,
  type StateListManagedEndpoints,
} from "../models/state-list-managed-endpoints.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  virtualclustersEndpointsRequestSchema,
  type VirtualclustersEndpointsRequest,
} from "../models/virtualclusters-endpoints-request.js";
import type { Servers } from "../servers.js";

export class Endpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Managed Endpoint
   *
   * @remarks
   * Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to
   * Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.CreateManagedEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createManagedEndpoint(
    request: Endpoints.CreateManagedEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateManagedEndpointResponse, Endpoints.CreateManagedEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/endpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => virtualclustersEndpointsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createManagedEndpointResponseSchema },
        errorFactory: Endpoints.CreateManagedEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Managed Endpoint
   *
   * @remarks
   * Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to
   * Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.DeleteManagedEndpointError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteManagedEndpoint(
    request: Endpoints.DeleteManagedEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteManagedEndpointResponse, Endpoints.DeleteManagedEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/endpoints/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteManagedEndpointResponseSchema },
        errorFactory: Endpoints.DeleteManagedEndpointError,
      },
      options,
    );
  }

  /**
   * Describe Managed Endpoint
   *
   * @remarks
   * Displays detailed information about a managed endpoint. A managed endpoint is a gateway that
   * connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with
   * your virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.DescribeManagedEndpointError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeManagedEndpoint(
    request: Endpoints.DescribeManagedEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeManagedEndpointResponse, Endpoints.DescribeManagedEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/endpoints/{id}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeManagedEndpointResponseSchema },
        errorFactory: Endpoints.DescribeManagedEndpointError,
      },
      options,
    );
  }

  /**
   * Get Session Endpoint
   *
   * @remarks
   * Returns the session endpoint URL and a time-limited authentication token for the specified
   * session. Use the endpoint and token to connect a client to the session. Call this operation
   * again when the authentication token expires to obtain a new token.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.GetSessionEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionEndpoint(
    request: Endpoints.GetSessionEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionEndpointResponse, Endpoints.GetSessionEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions/{sessionId}/endpoint"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSessionEndpointResponseSchema },
        errorFactory: Endpoints.GetSessionEndpointError,
      },
      options,
    );
  }

  /**
   * List Managed Endpoints
   *
   * @remarks
   * Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that
   * connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with
   * your virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.ListManagedEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listManagedEndpoints(
    request: Endpoints.ListManagedEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListManagedEndpointsResponse, Endpoints.ListManagedEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/endpoints",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() }],
        query: [
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "types", value: request.types, schema: s.optional(s.array(s.string())) },
          {
            name: "states",
            value: request.states,
            schema: s.optional(s.array(s.lazy(() => stateListManagedEndpointsSchema))),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listManagedEndpointsResponseSchema },
        errorFactory: Endpoints.ListManagedEndpointsError,
      },
      options,
    );
  }
}

export namespace Endpoints {
  export type CreateManagedEndpointRequest = {
    /** The ID of the virtual cluster for which a managed endpoint is created. */
    virtualClusterId: string;
    body?: VirtualclustersEndpointsRequest;
  };

  export class CreateManagedEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateManagedEndpointError> = [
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

  export type DeleteManagedEndpointRequest = {
    /** The ID of the managed endpoint. */
    id: string;
    /** The ID of the endpoint's virtual cluster. */
    virtualClusterId: string;
  };

  export class DeleteManagedEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteManagedEndpointError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeManagedEndpointRequest = {
    /** This output displays ID of the managed endpoint. */
    id: string;
    /** The ID of the endpoint's virtual cluster. */
    virtualClusterId: string;
  };

  export class DescribeManagedEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeManagedEndpointError> = [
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

  export type GetSessionEndpointRequest = {
    /** The ID of the application that the session belongs to. */
    applicationId: string;
    /** The ID of the session. */
    sessionId: string;
  };

  export class GetSessionEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionEndpointError> = [
      {
        on: 500,
        kind: "emrServerlessInternalServerException",
        decode: { kind: "json", schema: emrServerlessInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "emrServerlessResourceNotFoundException",
        decode: { kind: "json", schema: emrServerlessResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "emrServerlessValidationException",
        decode: { kind: "json", schema: emrServerlessValidationExceptionSchema },
      },
    ];
  }

  export type ListManagedEndpointsRequest = {
    /** The ID of the virtual cluster. */
    virtualClusterId: string;
    /** The date and time before which the endpoints are created. */
    createdBefore?: Date;
    /** The date and time after which the endpoints are created. */
    createdAfter?: Date;
    /** The types of the managed endpoints. */
    types?: string[];
    /** The states of the managed endpoints. */
    states?: StateListManagedEndpoints[];
    /** The maximum number of managed endpoints that can be listed. */
    maxResults?: number;
    /** The token for the next set of managed endpoints to return. */
    nextToken?: string;
  };

  export class ListManagedEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListManagedEndpointsError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
