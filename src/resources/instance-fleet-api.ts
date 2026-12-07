import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrInstanceFleetApiSchema,
  type XAmzTargetAmazonEmrInstanceFleetApi,
} from "../models/xamz-target-amazon-emr-instance-fleet-api.js";
import {
  xAmzTargetListInstanceFleetsSchema,
  type XAmzTargetListInstanceFleets,
} from "../models/xamz-target-list-instance-fleets.js";
import {
  xAmzTargetModifyInstanceFleetSchema,
  type XAmzTargetModifyInstanceFleet,
} from "../models/xamz-target-modify-instance-fleet.js";
import type { Servers } from "../servers.js";

export class InstanceFleetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Instance Fleet
   *
   * @remarks
   * Adds an instance fleet to a running cluster. The instance fleet configuration is available only
   * in Amazon EMR releases 4.8.0 and later, excluding 5.0.x.
   *
   * @returns Success
   *
   * @throws {@link InstanceFleetApi.AddInstanceFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addInstanceFleet(
    request: InstanceFleetApi.AddInstanceFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceFleetApi.AddInstanceFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#AddInstanceFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrInstanceFleetApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceFleetApi.AddInstanceFleetError,
      },
      options,
    );
  }

  /**
   * List Instance Fleets
   *
   * @remarks
   * Lists all available details about the instance fleets in a cluster. The instance fleet
   * configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x
   * versions.
   *
   * @returns Success
   *
   * @throws {@link InstanceFleetApi.ListInstanceFleetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceFleets(
    request: InstanceFleetApi.ListInstanceFleetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceFleetApi.ListInstanceFleetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListInstanceFleets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstanceFleetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceFleetApi.ListInstanceFleetsError,
      },
      options,
    );
  }

  /**
   * Modify Instance Fleet
   *
   * @remarks
   * Modifies the target On-Demand and target Spot capacities for the instance fleet with the
   * specified InstanceFleetID within the cluster specified using ClusterID. The call either
   * succeeds or fails atomically. The instance fleet configuration is available only in Amazon EMR
   * releases 4.8.0 and later, excluding 5.0.x versions.
   *
   * @returns Success
   *
   * @throws {@link InstanceFleetApi.ModifyInstanceFleetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceFleet(
    request: InstanceFleetApi.ModifyInstanceFleetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceFleetApi.ModifyInstanceFleetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ModifyInstanceFleet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyInstanceFleetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceFleetApi.ModifyInstanceFleetError,
      },
      options,
    );
  }
}

export namespace InstanceFleetApi {
  export type AddInstanceFleetRequest = {
    xAmzTarget: XAmzTargetAmazonEmrInstanceFleetApi;
  };

  export class AddInstanceFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddInstanceFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstanceFleetsRequest = {
    xAmzTarget: XAmzTargetListInstanceFleets;
  };

  export class ListInstanceFleetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceFleetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyInstanceFleetRequest = {
    xAmzTarget: XAmzTargetModifyInstanceFleet;
  };

  export class ModifyInstanceFleetError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyInstanceFleetError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
