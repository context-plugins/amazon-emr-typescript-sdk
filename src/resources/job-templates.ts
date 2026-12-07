import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createJobTemplateResponseSchema,
  type CreateJobTemplateResponse,
} from "../models/create-job-template-response.js";
import {
  deleteJobTemplateResponseSchema,
  type DeleteJobTemplateResponse,
} from "../models/delete-job-template-response.js";
import {
  describeJobTemplateResponseSchema,
  type DescribeJobTemplateResponse,
} from "../models/describe-job-template-response.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
import { jobtemplatesRequestSchema, type JobtemplatesRequest } from "../models/jobtemplates-request.js";
import {
  listJobTemplatesResponseSchema,
  type ListJobTemplatesResponse,
} from "../models/list-job-templates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class JobTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Job Template
   *
   * @remarks
   * Creates a job template. Job template stores values of StartJobRun API request in a template and
   * can be used to start a job run. Job template allows two use cases: avoid repeating recurring
   * StartJobRun API request values, enforcing certain values in StartJobRun API request.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.CreateJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createJobTemplate(
    request: JobTemplates.CreateJobTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/jobtemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => jobtemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createJobTemplateResponseSchema },
        errorFactory: JobTemplates.CreateJobTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Job Template
   *
   * @remarks
   * Deletes a job template. Job template stores values of StartJobRun API request in a template and
   * can be used to start a job run. Job template allows two use cases: avoid repeating recurring
   * StartJobRun API request values, enforcing certain values in StartJobRun API request.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.DeleteJobTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteJobTemplate(
    request: JobTemplates.DeleteJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteJobTemplateResponse, JobTemplates.DeleteJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/jobtemplates/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteJobTemplateResponseSchema },
        errorFactory: JobTemplates.DeleteJobTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Job Template
   *
   * @remarks
   * Displays detailed information about a specified job template. Job template stores values of
   * StartJobRun API request in a template and can be used to start a job run. Job template allows
   * two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain
   * values in StartJobRun API request.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.DescribeJobTemplateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeJobTemplate(
    request: JobTemplates.DescribeJobTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/jobtemplates/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeJobTemplateResponseSchema },
        errorFactory: JobTemplates.DescribeJobTemplateError,
      },
      options,
    );
  }

  /**
   * List Job Templates
   *
   * @remarks
   * Lists job templates based on a set of parameters. Job template stores values of StartJobRun API
   * request in a template and can be used to start a job run. Job template allows two use cases:
   * avoid repeating recurring StartJobRun API request values, enforcing certain values in
   * StartJobRun API request.
   *
   * @returns Success
   *
   * @throws {@link JobTemplates.ListJobTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobTemplates(
    request: JobTemplates.ListJobTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/jobtemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "createdAfter", value: request.createdAfter, schema: s.optional(s.dateTime()) },
          { name: "createdBefore", value: request.createdBefore, schema: s.optional(s.dateTime()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobTemplatesResponseSchema },
        errorFactory: JobTemplates.ListJobTemplatesError,
      },
      options,
    );
  }
}

export namespace JobTemplates {
  export type CreateJobTemplateRequest = {
    body?: JobtemplatesRequest;
  };

  export class CreateJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateJobTemplateError> = [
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

  export type DeleteJobTemplateRequest = {
    /** The ID of the job template that will be deleted. */
    id: string;
  };

  export class DeleteJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobTemplateError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DescribeJobTemplateRequest = {
    /** The ID of the job template that will be described. */
    id: string;
  };

  export class DescribeJobTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobTemplateError> = [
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

  export type ListJobTemplatesRequest = {
    /** The date and time after which the job templates were created. */
    createdAfter?: Date;
    /** The date and time before which the job templates were created. */
    createdBefore?: Date;
    /** The maximum number of job templates that can be listed. */
    maxResults?: number;
    /** The token for the next set of job templates to return. */
    nextToken?: string;
  };

  export class ListJobTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobTemplatesError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
