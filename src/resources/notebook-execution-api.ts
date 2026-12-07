import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrNotebookExecutionApiSchema,
  type XAmzTargetAmazonEmrNotebookExecutionApi,
} from "../models/xamz-target-amazon-emr-notebook-execution-api.js";
import {
  xAmzTargetListNotebookExecutionsSchema,
  type XAmzTargetListNotebookExecutions,
} from "../models/xamz-target-list-notebook-executions.js";
import {
  xAmzTargetStartNotebookExecutionSchema,
  type XAmzTargetStartNotebookExecution,
} from "../models/xamz-target-start-notebook-execution.js";
import {
  xAmzTargetStopNotebookExecutionSchema,
  type XAmzTargetStopNotebookExecution,
} from "../models/xamz-target-stop-notebook-execution.js";
import type { Servers } from "../servers.js";

export class NotebookExecutionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Notebook Execution
   *
   * @remarks
   * Provides details of a notebook execution.
   *
   * @returns Success
   *
   * @throws {@link NotebookExecutionApi.DescribeNotebookExecutionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNotebookExecution(
    request: NotebookExecutionApi.DescribeNotebookExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookExecutionApi.DescribeNotebookExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeNotebookExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrNotebookExecutionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookExecutionApi.DescribeNotebookExecutionError,
      },
      options,
    );
  }

  /**
   * List Notebook Executions
   *
   * @remarks
   * Provides summaries of all notebook executions. You can filter the list based on multiple
   * criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions
   * and a marker to track the paging of a longer notebook execution list across multiple
   * ListNotebookExecutions calls.
   *
   * @returns Success
   *
   * @throws {@link NotebookExecutionApi.ListNotebookExecutionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotebookExecutions(
    request: NotebookExecutionApi.ListNotebookExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookExecutionApi.ListNotebookExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListNotebookExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListNotebookExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookExecutionApi.ListNotebookExecutionsError,
      },
      options,
    );
  }

  /**
   * Start Notebook Execution
   *
   * @remarks
   * Starts a notebook execution.
   *
   * @returns Success
   *
   * @throws {@link NotebookExecutionApi.StartNotebookExecutionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startNotebookExecution(
    request: NotebookExecutionApi.StartNotebookExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookExecutionApi.StartNotebookExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#StartNotebookExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartNotebookExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookExecutionApi.StartNotebookExecutionError,
      },
      options,
    );
  }

  /**
   * Stop Notebook Execution
   *
   * @remarks
   * Stops a notebook execution.
   *
   * @returns Success
   *
   * @throws {@link NotebookExecutionApi.StopNotebookExecutionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopNotebookExecution(
    request: NotebookExecutionApi.StopNotebookExecutionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotebookExecutionApi.StopNotebookExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#StopNotebookExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopNotebookExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotebookExecutionApi.StopNotebookExecutionError,
      },
      options,
    );
  }
}

export namespace NotebookExecutionApi {
  export type DescribeNotebookExecutionRequest = {
    xAmzTarget: XAmzTargetAmazonEmrNotebookExecutionApi;
  };

  export class DescribeNotebookExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNotebookExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListNotebookExecutionsRequest = {
    xAmzTarget: XAmzTargetListNotebookExecutions;
  };

  export class ListNotebookExecutionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListNotebookExecutionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartNotebookExecutionRequest = {
    xAmzTarget: XAmzTargetStartNotebookExecution;
  };

  export class StartNotebookExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartNotebookExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopNotebookExecutionRequest = {
    xAmzTarget: XAmzTargetStopNotebookExecution;
  };

  export class StopNotebookExecutionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopNotebookExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
