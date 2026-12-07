import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  applicationsRequestUpdateApplicationSchema,
  type ApplicationsRequestUpdateApplication,
} from "../models/applications-request-update-application.js";
import { applicationsRequestSchema, type ApplicationsRequest } from "../models/applications-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApplicationResponseSchema,
  type CreateApplicationResponse,
} from "../models/create-application-response.js";
import {
  emrServerlessInternalServerExceptionSchema,
  type EmrServerlessInternalServerException,
} from "../models/emr-serverless-internal-server-exception.js";
import {
  emrServerlessResourceNotFoundExceptionSchema,
  type EmrServerlessResourceNotFoundException,
} from "../models/emr-serverless-resource-not-found-exception.js";
import {
  emrServerlessValidationExceptionSchema,
  type EmrServerlessValidationException,
} from "../models/emr-serverless-validation-exception.js";
import {
  getApplicationResponseSchema,
  type GetApplicationResponse,
} from "../models/get-application-response.js";
import {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "../models/list-applications-response.js";
import {
  updateApplicationResponseSchema,
  type UpdateApplicationResponse,
} from "../models/update-application-response.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates an application.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApplication(
    request: Applications.CreateApplicationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApplicationResponseSchema },
        errorFactory: Applications.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Deletes an application. An application has to be in a stopped or created state in order to be
   * deleted.
   *
   * @returns Success
   *
   * @throws {@link Applications.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApplication(
    request: Applications.DeleteApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Get Application
   *
   * @remarks
   * Displays detailed information about a specified application.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApplication(
    request: Applications.GetApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationResponse, Applications.GetApplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationResponseSchema },
        errorFactory: Applications.GetApplicationError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists applications based on a set of parameters.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplications(
    request: Applications.ListApplicationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "states", value: request.states, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationsResponseSchema },
        errorFactory: Applications.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates a specified application. An application has to be in a stopped or created state in
   * order to be updated.
   *
   * @returns Success
   *
   * @throws {@link Applications.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApplication(
    request: Applications.UpdateApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateApplicationResponse, Applications.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/applications/{applicationId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestUpdateApplicationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateApplicationResponseSchema },
        errorFactory: Applications.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type CreateApplicationRequest = {
    body?: ApplicationsRequest;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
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

  export type DeleteApplicationRequest = {
    /** The ID of the application that will be deleted. */
    applicationId: string;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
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

  export type GetApplicationRequest = {
    /** The ID of the application that will be described. */
    applicationId: string;
  };

  export class GetApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationError> = [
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

  export type ListApplicationsRequest = {
    /** The token for the next set of application results. */
    nextToken?: string;
    /** The maximum number of applications that can be listed. */
    maxResults?: number;
    /**
     * An optional filter for application states. Note that if this filter contains multiple states,
     * the resulting list will be grouped by the state.
     */
    states?: string[];
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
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

  export type UpdateApplicationRequest = {
    /** The ID of the application to update. */
    applicationId: string;
    body?: ApplicationsRequestUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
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
