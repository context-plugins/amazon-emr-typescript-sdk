import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetPutAutoTerminationPolicySchema,
  type XAmzTargetPutAutoTerminationPolicy,
} from "../models/xamz-target-put-auto-termination-policy.js";
import {
  xAmzTargetRemoveAutoTerminationPolicySchema,
  type XAmzTargetRemoveAutoTerminationPolicy,
} from "../models/xamz-target-remove-auto-termination-policy.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AutoTerminationPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Auto Termination Policy
   *
   * @remarks
   * Returns the auto-termination policy for an Amazon EMR cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutoTerminationPolicy(
    request: AutoTerminationPolicyApi.GetAutoTerminationPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetAutoTerminationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Auto Termination Policy
   *
   * @remarks
   * Auto-termination is supported in Amazon EMR releases 5.30.0 and 6.1.0 and later. For more
   * information, see Using an auto-termination policy. Creates or updates an auto-termination
   * policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in
   * seconds after which a cluster automatically terminates. For alternative cluster termination
   * options, see Control cluster termination.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAutoTerminationPolicy(
    request: AutoTerminationPolicyApi.PutAutoTerminationPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#PutAutoTerminationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutAutoTerminationPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Remove Auto Termination Policy
   *
   * @remarks
   * Removes an auto-termination policy from an Amazon EMR cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeAutoTerminationPolicy(
    request: AutoTerminationPolicyApi.RemoveAutoTerminationPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#RemoveAutoTerminationPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRemoveAutoTerminationPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace AutoTerminationPolicyApi {
  export type GetAutoTerminationPolicyRequest = {
    xAmzTarget: XAmzTarget;
  };

  export type PutAutoTerminationPolicyRequest = {
    xAmzTarget: XAmzTargetPutAutoTerminationPolicy;
  };

  export type RemoveAutoTerminationPolicyRequest = {
    xAmzTarget: XAmzTargetRemoveAutoTerminationPolicy;
  };
}
