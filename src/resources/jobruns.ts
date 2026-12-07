import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  applicationsJobrunsRequestSchema,
  type ApplicationsJobrunsRequest,
} from "../models/applications-jobruns-request.js";
import { cancelJobRunResponseSchema, type CancelJobRunResponse } from "../models/cancel-job-run-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  describeJobRunResponseSchema,
  type DescribeJobRunResponse,
} from "../models/describe-job-run-response.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
import {
  emrServerlessCancelJobRunResponseSchema,
  type EmrServerlessCancelJobRunResponse,
} from "../models/emr-serverless-cancel-job-run-response.js";
import {
  emrServerlessInternalServerExceptionSchema,
  type EmrServerlessInternalServerException,
} from "../models/emr-serverless-internal-server-exception.js";
import {
  emrServerlessListJobRunsResponseSchema,
  type EmrServerlessListJobRunsResponse,
} from "../models/emr-serverless-list-job-runs-response.js";
import {
  emrServerlessResourceNotFoundExceptionSchema,
  type EmrServerlessResourceNotFoundException,
} from "../models/emr-serverless-resource-not-found-exception.js";
import {
  emrServerlessStartJobRunResponseSchema,
  type EmrServerlessStartJobRunResponse,
} from "../models/emr-serverless-start-job-run-response.js";
import {
  emrServerlessValidationExceptionSchema,
  type EmrServerlessValidationException,
} from "../models/emr-serverless-validation-exception.js";
import { getJobRunResponseSchema, type GetJobRunResponse } from "../models/get-job-run-response.js";
import { listJobRunsResponseSchema, type ListJobRunsResponse } from "../models/list-job-runs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { startJobRunResponseSchema, type StartJobRunResponse } from "../models/start-job-run-response.js";
import { stateListJobRunsSchema, type StateListJobRuns } from "../models/state-list-job-runs.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  virtualclustersJobrunsRequestSchema,
  type VirtualclustersJobrunsRequest,
} from "../models/virtualclusters-jobruns-request.js";
import type { Servers } from "../servers.js";

export class Jobruns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Job Run
   *
   * @remarks
   * Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or
   * SparkSQL query, that you submit to Amazon EMR on EKS.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.CancelJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelJobRun(
    request: Jobruns.CancelJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelJobRunResponse, Jobruns.CancelJobRunError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/jobruns/{id}",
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
        success: { kind: "json", schema: cancelJobRunResponseSchema },
        errorFactory: Jobruns.CancelJobRunError,
      },
      options,
    );
  }

  /**
   * Cancel Job Run
   *
   * @remarks
   * Cancels a job run.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.CancelJobRunAmazonEmrJobrunsApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelJobRunAmazonEmrJobrunsApi(
    request: Jobruns.CancelJobRunAmazonEmrJobrunsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<EmrServerlessCancelJobRunResponse, Jobruns.CancelJobRunAmazonEmrJobrunsApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns/{jobRunId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "jobRunId", value: request.jobRunId, schema: s.string() },
        ],
        query: [
          {
            name: "shutdownGracePeriodInSeconds",
            value: request.shutdownGracePeriodInSeconds,
            schema: s.optional(s.int()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: emrServerlessCancelJobRunResponseSchema },
        errorFactory: Jobruns.CancelJobRunAmazonEmrJobrunsApiError,
      },
      options,
    );
  }

  /**
   * Describe Job Run
   *
   * @remarks
   * Displays detailed information about a job run. A job run is a unit of work, such as a Spark
   * jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.DescribeJobRunError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJobRun(
    request: Jobruns.DescribeJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobRunResponse, Jobruns.DescribeJobRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/jobruns/{id}",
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
        success: { kind: "json", schema: describeJobRunResponseSchema },
        errorFactory: Jobruns.DescribeJobRunError,
      },
      options,
    );
  }

  /**
   * Get Job Run
   *
   * @remarks
   * Displays detailed information about a job run.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.GetJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJobRun(
    request: Jobruns.GetJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetJobRunResponse, Jobruns.GetJobRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns/{jobRunId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "jobRunId", value: request.jobRunId, schema: s.string() },
        ],
        query: [{ name: "attempt", value: request.attempt, schema: s.optional(s.int()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobRunResponseSchema },
        errorFactory: Jobruns.GetJobRunError,
      },
      options,
    );
  }

  /**
   * List Job Runs
   *
   * @remarks
   * Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar,
   * PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.ListJobRunsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobRuns(
    request: Jobruns.ListJobRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobRunsResponse, Jobruns.ListJobRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/jobruns",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() }],
        query: [
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "states",
            value: request.states,
            schema: s.optional(s.array(s.lazy(() => stateListJobRunsSchema))),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobRunsResponseSchema },
        errorFactory: Jobruns.ListJobRunsError,
      },
      options,
    );
  }

  /**
   * List Job Runs
   *
   * @remarks
   * Lists job runs based on a set of parameters.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.ListJobRunsAmazonEmrJobrunsApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobRunsAmazonEmrJobrunsApi(
    request: Jobruns.ListJobRunsAmazonEmrJobrunsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<EmrServerlessListJobRunsResponse, Jobruns.ListJobRunsAmazonEmrJobrunsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "createdAtAfter", value: request.createdAtAfter, schema: s.optional(s.dateTime()) },
          { name: "createdAtBefore", value: request.createdAtBefore, schema: s.optional(s.dateTime()) },
          { name: "states", value: request.states, schema: s.optional(s.array(s.string())) },
          { name: "mode", value: request.mode, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: emrServerlessListJobRunsResponseSchema },
        errorFactory: Jobruns.ListJobRunsAmazonEmrJobrunsApiError,
      },
      options,
    );
  }

  /**
   * Start Job Run
   *
   * @remarks
   * Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL
   * query, that you submit to Amazon EMR on EKS.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.StartJobRunError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startJobRun(
    request: Jobruns.StartJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartJobRunResponse, Jobruns.StartJobRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterId}/jobruns",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "virtualClusterId", value: request.virtualClusterId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => virtualclustersJobrunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startJobRunResponseSchema },
        errorFactory: Jobruns.StartJobRunError,
      },
      options,
    );
  }

  /**
   * Start Job Run
   *
   * @remarks
   * Starts a job run.
   *
   * @returns Success
   *
   * @throws {@link Jobruns.StartJobRunAmazonEmrJobrunsApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startJobRunAmazonEmrJobrunsApi(
    request: Jobruns.StartJobRunAmazonEmrJobrunsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<EmrServerlessStartJobRunResponse, Jobruns.StartJobRunAmazonEmrJobrunsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsJobrunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: emrServerlessStartJobRunResponseSchema },
        errorFactory: Jobruns.StartJobRunAmazonEmrJobrunsApiError,
      },
      options,
    );
  }
}

export namespace Jobruns {
  export type CancelJobRunRequest = {
    /** The ID of the job run to cancel. */
    id: string;
    /** The ID of the virtual cluster for which the job run will be canceled. */
    virtualClusterId: string;
  };

  export class CancelJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobRunError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CancelJobRunAmazonEmrJobrunsApiRequest = {
    /** The ID of the application on which the job run will be canceled. */
    applicationId: string;
    /** The ID of the job run to cancel. */
    jobRunId: string;
    /**
     * The duration in seconds to wait before forcefully terminating the job after cancellation is
     * requested.
     */
    shutdownGracePeriodInSeconds?: number;
  };

  export class CancelJobRunAmazonEmrJobrunsApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelJobRunAmazonEmrJobrunsApiError> = [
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

  export type DescribeJobRunRequest = {
    /** The ID of the job run request. */
    id: string;
    /** The ID of the virtual cluster for which the job run is submitted. */
    virtualClusterId: string;
  };

  export class DescribeJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobRunError> = [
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

  export type GetJobRunRequest = {
    /** The ID of the application on which the job run is submitted. */
    applicationId: string;
    /** The ID of the job run. */
    jobRunId: string;
    /**
     * An optimal parameter that indicates the amount of attempts for the job. If not specified,
     * this value defaults to the attempt of the latest job.
     */
    attempt?: number;
  };

  export class GetJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobRunError> = [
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

  export type ListJobRunsRequest = {
    /** The ID of the virtual cluster for which to list the job run. */
    virtualClusterId: string;
    /** The date and time before which the job runs were submitted. */
    createdBefore?: Date;
    /** The date and time after which the job runs were submitted. */
    createdAfter?: Date;
    /** The name of the job run. */
    name?: string;
    /** The states of the job run. */
    states?: StateListJobRuns[];
    /** The maximum number of job runs that can be listed. */
    maxResults?: number;
    /** The token for the next set of job runs to return. */
    nextToken?: string;
  };

  export class ListJobRunsError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobRunsError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListJobRunsAmazonEmrJobrunsApiRequest = {
    /** The ID of the application for which to list the job run. */
    applicationId: string;
    /** The token for the next set of job run results. */
    nextToken?: string;
    /** The maximum number of job runs that can be listed. */
    maxResults?: number;
    /** The lower bound of the option to filter by creation date and time. */
    createdAtAfter?: Date;
    /** The upper bound of the option to filter by creation date and time. */
    createdAtBefore?: Date;
    /**
     * An optional filter for job run states. Note that if this filter contains multiple states, the
     * resulting list will be grouped by the state.
     */
    states?: string[];
    /** The mode of the job runs to list. */
    mode?: string;
  };

  export class ListJobRunsAmazonEmrJobrunsApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobRunsAmazonEmrJobrunsApiError> = [
      {
        on: 500,
        kind: "emrServerlessInternalServerException",
        decode: { kind: "json", schema: emrServerlessInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "emrServerlessValidationException",
        decode: { kind: "json", schema: emrServerlessValidationExceptionSchema },
      },
    ];
  }

  export type StartJobRunRequest = {
    /** The virtual cluster ID for which the job run request is submitted. */
    virtualClusterId: string;
    body?: VirtualclustersJobrunsRequest;
  };

  export class StartJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartJobRunError> = [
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

  export type StartJobRunAmazonEmrJobrunsApiRequest = {
    /** The ID of the application on which to run the job. */
    applicationId: string;
    body?: ApplicationsJobrunsRequest;
  };

  export class StartJobRunAmazonEmrJobrunsApiError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartJobRunAmazonEmrJobrunsApiError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
}
