import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrStepApiSchema,
  type XAmzTargetAmazonEmrStepApi,
} from "../models/xamz-target-amazon-emr-step-api.js";
import {
  xAmzTargetDescribeStepSchema,
  type XAmzTargetDescribeStep,
} from "../models/xamz-target-describe-step.js";
import { xAmzTargetListStepsSchema, type XAmzTargetListSteps } from "../models/xamz-target-list-steps.js";
import type { Servers } from "../servers.js";

export class StepApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Steps
   *
   * @remarks
   * Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions
   * 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each
   * CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a
   * step will be canceled, even if the request is successfully submitted. When you use Amazon EMR
   * releases 5.28.0 and later, you can cancel steps that are in a PENDING or RUNNING state. In
   * earlier versions of Amazon EMR, you can only cancel steps that are in a PENDING state.
   *
   * @returns Success
   *
   * @throws {@link StepApi.CancelStepsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelSteps(
    request: StepApi.CancelStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StepApi.CancelStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#CancelSteps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonEmrStepApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StepApi.CancelStepsError,
      },
      options,
    );
  }

  /**
   * Describe Step
   *
   * @remarks
   * Provides more detail about the cluster step.
   *
   * @returns Success
   *
   * @throws {@link StepApi.DescribeStepError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeStep(
    request: StepApi.DescribeStepRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StepApi.DescribeStepError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeStep"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeStepSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StepApi.DescribeStepError,
      },
      options,
    );
  }

  /**
   * List Steps
   *
   * @remarks
   * Provides a list of steps for the cluster in reverse order unless you specify stepIds with the
   * request or filter by StepStates. You can specify a maximum of 10 stepIDs. The CLI automatically
   * paginates results to return a list greater than 50 steps. To return more than 50 steps using
   * the CLI, specify a Marker, which is a pagination token that indicates the next set of steps to
   * retrieve.
   *
   * @returns Success
   *
   * @throws {@link StepApi.ListStepsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSteps(
    request: StepApi.ListStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StepApi.ListStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListSteps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListStepsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StepApi.ListStepsError,
      },
      options,
    );
  }
}

export namespace StepApi {
  export type CancelStepsRequest = {
    xAmzTarget: XAmzTargetAmazonEmrStepApi;
  };

  export class CancelStepsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelStepsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStepRequest = {
    xAmzTarget: XAmzTargetDescribeStep;
  };

  export class DescribeStepError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStepError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStepsRequest = {
    xAmzTarget: XAmzTargetListSteps;
  };

  export class ListStepsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStepsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
