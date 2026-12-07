import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrStudioApiSchema,
  type XAmzTargetAmazonEmrStudioApi,
} from "../models/xamz-target-amazon-emr-studio-api.js";
import {
  xAmzTargetDeleteStudioSchema,
  type XAmzTargetDeleteStudio,
} from "../models/xamz-target-delete-studio.js";
import {
  xAmzTargetDescribeStudioSchema,
  type XAmzTargetDescribeStudio,
} from "../models/xamz-target-describe-studio.js";
import {
  xAmzTargetListStudiosSchema,
  type XAmzTargetListStudios,
} from "../models/xamz-target-list-studios.js";
import {
  xAmzTargetUpdateStudioSchema,
  type XAmzTargetUpdateStudio,
} from "../models/xamz-target-update-studio.js";
import type { Servers } from "../servers.js";

export class StudioApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Studio
   *
   * @remarks
   * Creates a new Amazon EMR Studio.
   *
   * @returns Success
   *
   * @throws {@link StudioApi.CreateStudioError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createStudio(
    request: StudioApi.CreateStudioRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioApi.CreateStudioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#CreateStudio"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonEmrStudioApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioApi.CreateStudioError,
      },
      options,
    );
  }

  /**
   * Delete Studio
   *
   * @remarks
   * Removes an Amazon EMR Studio from the Studio metadata store.
   *
   * @returns Success
   *
   * @throws {@link StudioApi.DeleteStudioError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteStudio(
    request: StudioApi.DeleteStudioRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioApi.DeleteStudioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DeleteStudio"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteStudioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioApi.DeleteStudioError,
      },
      options,
    );
  }

  /**
   * Describe Studio
   *
   * @remarks
   * Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL,
   * and so on.
   *
   * @returns Success
   *
   * @throws {@link StudioApi.DescribeStudioError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStudio(
    request: StudioApi.DescribeStudioRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioApi.DescribeStudioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeStudio"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeStudioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioApi.DescribeStudioError,
      },
      options,
    );
  }

  /**
   * List Studios
   *
   * @remarks
   * Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The
   * list includes details such as ID, Studio Access URL, and creation time for each Studio.
   *
   * @returns Success
   *
   * @throws {@link StudioApi.ListStudiosError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listStudios(
    request: StudioApi.ListStudiosRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioApi.ListStudiosError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListStudios"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStudiosSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioApi.ListStudiosError,
      },
      options,
    );
  }

  /**
   * Update Studio
   *
   * @remarks
   * Updates an Amazon EMR Studio configuration, including attributes such as name, description, and
   * subnets.
   *
   * @returns Success
   *
   * @throws {@link StudioApi.UpdateStudioError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateStudio(
    request: StudioApi.UpdateStudioRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StudioApi.UpdateStudioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#UpdateStudio"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateStudioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StudioApi.UpdateStudioError,
      },
      options,
    );
  }
}

export namespace StudioApi {
  export type CreateStudioRequest = {
    xAmzTarget: XAmzTargetAmazonEmrStudioApi;
  };

  export class CreateStudioError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateStudioError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStudioRequest = {
    xAmzTarget: XAmzTargetDeleteStudio;
  };

  export class DeleteStudioError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStudioError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStudioRequest = {
    xAmzTarget: XAmzTargetDescribeStudio;
  };

  export class DescribeStudioError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStudioError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStudiosRequest = {
    xAmzTarget: XAmzTargetListStudios;
  };

  export class ListStudiosError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStudiosError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStudioRequest = {
    xAmzTarget: XAmzTargetUpdateStudio;
  };

  export class UpdateStudioError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStudioError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
