import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrStudioSessionMappingApiSchema,
  type XAmzTargetAmazonEmrStudioSessionMappingApi,
} from "../models/xamz-target-amazon-emr-studio-session-mapping-api.js";
import {
  xAmzTargetDeleteStudioSessionMappingSchema,
  type XAmzTargetDeleteStudioSessionMapping,
} from "../models/xamz-target-delete-studio-session-mapping.js";
import {
  xAmzTargetGetStudioSessionMappingSchema,
  type XAmzTargetGetStudioSessionMapping,
} from "../models/xamz-target-get-studio-session-mapping.js";
import {
  xAmzTargetListStudioSessionMappingsSchema,
  type XAmzTargetListStudioSessionMappings,
} from "../models/xamz-target-list-studio-session-mappings.js";
import {
  xAmzTargetUpdateStudioSessionMappingSchema,
  type XAmzTargetUpdateStudioSessionMapping,
} from "../models/xamz-target-update-studio-session-mapping.js";
import type { Servers } from "../servers.js";

export class StudioSessionMapping {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Studio Session Mapping
   *
   * @remarks
   * Maps a user or group to the Amazon EMR Studio specified by StudioId, and applies a session
   * policy to refine Studio permissions for that user or group. Use CreateStudioSessionMapping to
   * assign users to a Studio when you use IAM Identity Center authentication. For instructions on
   * how to assign users to a Studio when you use IAM authentication, see Assign a user or group to
   * your EMR Studio.
   *
   * @returns Success
   *
   * @throws {@link StudioSessionMapping.CreateStudioSessionMappingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStudioSessionMapping(
    request: StudioSessionMapping.CreateStudioSessionMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioSessionMapping.CreateStudioSessionMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#CreateStudioSessionMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrStudioSessionMappingApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioSessionMapping.CreateStudioSessionMappingError,
      },
      options,
    );
  }

  /**
   * Delete Studio Session Mapping
   *
   * @remarks
   * Removes a user or group from an Amazon EMR Studio.
   *
   * @returns Success
   *
   * @throws {@link StudioSessionMapping.DeleteStudioSessionMappingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStudioSessionMapping(
    request: StudioSessionMapping.DeleteStudioSessionMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioSessionMapping.DeleteStudioSessionMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DeleteStudioSessionMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteStudioSessionMappingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioSessionMapping.DeleteStudioSessionMappingError,
      },
      options,
    );
  }

  /**
   * Get Studio Session Mapping
   *
   * @remarks
   * Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).
   *
   * @returns Success
   *
   * @throws {@link StudioSessionMapping.GetStudioSessionMappingError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStudioSessionMapping(
    request: StudioSessionMapping.GetStudioSessionMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioSessionMapping.GetStudioSessionMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetStudioSessionMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetStudioSessionMappingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioSessionMapping.GetStudioSessionMappingError,
      },
      options,
    );
  }

  /**
   * List Studio Session Mappings
   *
   * @remarks
   * Returns a list of all user or group session mappings for the Amazon EMR Studio specified by
   * StudioId.
   *
   * @returns Success
   *
   * @throws {@link StudioSessionMapping.ListStudioSessionMappingsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStudioSessionMappings(
    request: StudioSessionMapping.ListStudioSessionMappingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioSessionMapping.ListStudioSessionMappingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListStudioSessionMappings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListStudioSessionMappingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioSessionMapping.ListStudioSessionMappingsError,
      },
      options,
    );
  }

  /**
   * Update Studio Session Mapping
   *
   * @remarks
   * Updates the session policy attached to the user or group for the specified Amazon EMR Studio.
   *
   * @returns Success
   *
   * @throws {@link StudioSessionMapping.UpdateStudioSessionMappingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStudioSessionMapping(
    request: StudioSessionMapping.UpdateStudioSessionMappingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioSessionMapping.UpdateStudioSessionMappingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#UpdateStudioSessionMapping"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateStudioSessionMappingSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioSessionMapping.UpdateStudioSessionMappingError,
      },
      options,
    );
  }
}

export namespace StudioSessionMapping {
  export type CreateStudioSessionMappingRequest = {
    xAmzTarget: XAmzTargetAmazonEmrStudioSessionMappingApi;
  };

  export class CreateStudioSessionMappingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateStudioSessionMappingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStudioSessionMappingRequest = {
    xAmzTarget: XAmzTargetDeleteStudioSessionMapping;
  };

  export class DeleteStudioSessionMappingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStudioSessionMappingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetStudioSessionMappingRequest = {
    xAmzTarget: XAmzTargetGetStudioSessionMapping;
  };

  export class GetStudioSessionMappingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetStudioSessionMappingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStudioSessionMappingsRequest = {
    xAmzTarget: XAmzTargetListStudioSessionMappings;
  };

  export class ListStudioSessionMappingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStudioSessionMappingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStudioSessionMappingRequest = {
    xAmzTarget: XAmzTargetUpdateStudioSessionMapping;
  };

  export class UpdateStudioSessionMappingError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStudioSessionMappingError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
