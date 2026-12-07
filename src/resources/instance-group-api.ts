import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrInstanceGroupApiSchema,
  type XAmzTargetAmazonEmrInstanceGroupApi,
} from "../models/xamz-target-amazon-emr-instance-group-api.js";
import {
  xAmzTargetListInstanceGroupsSchema,
  type XAmzTargetListInstanceGroups,
} from "../models/xamz-target-list-instance-groups.js";
import {
  xAmzTargetModifyInstanceGroupsSchema,
  type XAmzTargetModifyInstanceGroups,
} from "../models/xamz-target-modify-instance-groups.js";
import type { Servers } from "../servers.js";

export class InstanceGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Instance Groups
   *
   * @remarks
   * Adds one or more instance groups to a running cluster.
   *
   * @returns Success
   *
   * @throws {@link InstanceGroupApi.AddInstanceGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addInstanceGroups(
    request: InstanceGroupApi.AddInstanceGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceGroupApi.AddInstanceGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#AddInstanceGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrInstanceGroupApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceGroupApi.AddInstanceGroupsError,
      },
      options,
    );
  }

  /**
   * List Instance Groups
   *
   * @remarks
   * Provides all available details about the instance groups in a cluster.
   *
   * @returns Success
   *
   * @throws {@link InstanceGroupApi.ListInstanceGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceGroups(
    request: InstanceGroupApi.ListInstanceGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceGroupApi.ListInstanceGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListInstanceGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstanceGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceGroupApi.ListInstanceGroupsError,
      },
      options,
    );
  }

  /**
   * Modify Instance Groups
   *
   * @remarks
   * ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance
   * group. The input parameters include the new target instance count for the group and the
   * instance group ID. The call will either succeed or fail atomically.
   *
   * @returns Success
   *
   * @throws {@link InstanceGroupApi.ModifyInstanceGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceGroups(
    request: InstanceGroupApi.ModifyInstanceGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceGroupApi.ModifyInstanceGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ModifyInstanceGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyInstanceGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceGroupApi.ModifyInstanceGroupsError,
      },
      options,
    );
  }
}

export namespace InstanceGroupApi {
  export type AddInstanceGroupsRequest = {
    xAmzTarget: XAmzTargetAmazonEmrInstanceGroupApi;
  };

  export class AddInstanceGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddInstanceGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceGroupsRequest = {
    xAmzTarget: XAmzTargetListInstanceGroups;
  };

  export class ListInstanceGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyInstanceGroupsRequest = {
    xAmzTarget: XAmzTargetModifyInstanceGroups;
  };

  export class ModifyInstanceGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyInstanceGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
