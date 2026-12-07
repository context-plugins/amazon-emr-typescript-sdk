import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrManagedScalingPolicyApiSchema,
  type XAmzTargetAmazonEmrManagedScalingPolicyApi,
} from "../models/xamz-target-amazon-emr-managed-scaling-policy-api.js";
import {
  xAmzTargetPutManagedScalingPolicySchema,
  type XAmzTargetPutManagedScalingPolicy,
} from "../models/xamz-target-put-managed-scaling-policy.js";
import {
  xAmzTargetRemoveManagedScalingPolicySchema,
  type XAmzTargetRemoveManagedScalingPolicy,
} from "../models/xamz-target-remove-managed-scaling-policy.js";
import type { Servers } from "../servers.js";

export class ManagedScalingPolicyApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Managed Scaling Policy
   *
   * @remarks
   * Fetches the attached managed scaling policy for an Amazon EMR cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getManagedScalingPolicy(
    request: ManagedScalingPolicyApi.GetManagedScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetManagedScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrManagedScalingPolicyApiSchema,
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
   * Put Managed Scaling Policy
   *
   * @remarks
   * Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling
   * policy defines the limits for resources, such as Amazon EC2 instances that can be added or
   * terminated from a cluster. The policy only applies to the core and task nodes. The master node
   * cannot be scaled after initial configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putManagedScalingPolicy(
    request: ManagedScalingPolicyApi.PutManagedScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#PutManagedScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutManagedScalingPolicySchema,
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
   * Remove Managed Scaling Policy
   *
   * @remarks
   * Removes a managed scaling policy from a specified Amazon EMR cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeManagedScalingPolicy(
    request: ManagedScalingPolicyApi.RemoveManagedScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#RemoveManagedScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRemoveManagedScalingPolicySchema,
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

export namespace ManagedScalingPolicyApi {
  export type GetManagedScalingPolicyRequest = {
    xAmzTarget: XAmzTargetAmazonEmrManagedScalingPolicyApi;
  };

  export type PutManagedScalingPolicyRequest = {
    xAmzTarget: XAmzTargetPutManagedScalingPolicy;
  };

  export type RemoveManagedScalingPolicyRequest = {
    xAmzTarget: XAmzTargetRemoveManagedScalingPolicy;
  };
}
