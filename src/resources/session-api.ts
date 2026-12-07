import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  applicationsSessionsRequestSchema,
  type ApplicationsSessionsRequest,
} from "../models/applications-sessions-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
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
import { getSessionResponseSchema, type GetSessionResponse } from "../models/get-session-response.js";
import { listSessionsResponseSchema, type ListSessionsResponse } from "../models/list-sessions-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { startSessionResponseSchema, type StartSessionResponse } from "../models/start-session-response.js";
import {
  terminateSessionResponseSchema,
  type TerminateSessionResponse,
} from "../models/terminate-session-response.js";
import {
  xAmzTargetAmazonEmrSessionApiSchema,
  type XAmzTargetAmazonEmrSessionApi,
} from "../models/xamz-target-amazon-emr-session-api.js";
import {
  xAmzTargetListSessionsSchema,
  type XAmzTargetListSessions,
} from "../models/xamz-target-list-sessions.js";
import {
  xAmzTargetStartSessionSchema,
  type XAmzTargetStartSession,
} from "../models/xamz-target-start-session.js";
import type { Servers } from "../servers.js";

export class SessionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Session
   *
   * @remarks
   * Returns detailed information about a session.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.GetSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSession(
    request: SessionApi.GetSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SessionApi.GetSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonEmrSessionApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SessionApi.GetSessionError,
      },
      options,
    );
  }

  /**
   * Get Session
   *
   * @remarks
   * Displays detailed information about a session.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.GetSessionAmazonEmrSessionApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionAmazonEmrSessionApi(
    request: SessionApi.GetSessionAmazonEmrSessionApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionResponse, SessionApi.GetSessionAmazonEmrSessionApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions/{sessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSessionResponseSchema },
        errorFactory: SessionApi.GetSessionAmazonEmrSessionApiError,
      },
      options,
    );
  }

  /**
   * List Sessions
   *
   * @remarks
   * Lists the sessions on a cluster. You can filter the results by session state. Newer sessions
   * are returned first.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.ListSessionsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessions(
    request: SessionApi.ListSessionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SessionApi.ListSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SessionApi.ListSessionsError,
      },
      options,
    );
  }

  /**
   * List Sessions
   *
   * @remarks
   * Lists sessions for the specified application. You can filter sessions by state and creation
   * time.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.ListSessionsAmazonEmrSessionApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSessionsAmazonEmrSessionApi(
    request: SessionApi.ListSessionsAmazonEmrSessionApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSessionsResponse, SessionApi.ListSessionsAmazonEmrSessionApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "states", value: request.states, schema: s.optional(s.array(s.string())) },
          { name: "createdAtAfter", value: request.createdAtAfter, schema: s.optional(s.dateTime()) },
          { name: "createdAtBefore", value: request.createdAtBefore, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSessionsResponseSchema },
        errorFactory: SessionApi.ListSessionsAmazonEmrSessionApiError,
      },
      options,
    );
  }

  /**
   * Start Session
   *
   * @remarks
   * Creates and starts a new Spark Connect session on the specified cluster. The cluster must be in
   * the RUNNING or WAITING state and have sessions enabled. This operation is supported in Amazon
   * EMR Spark 8.0.0 and later.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.StartSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSession(
    request: SessionApi.StartSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SessionApi.StartSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#StartSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SessionApi.StartSessionError,
      },
      options,
    );
  }

  /**
   * Start Session
   *
   * @remarks
   * Creates and starts a new session on the specified application. The application must be in the
   * STARTED state or have AutoStart enabled, and have interactive sessions enabled. This operation
   * is supported for EMR release 7.13.0 and later.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.StartSessionAmazonEmrSessionApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSessionAmazonEmrSessionApi(
    request: SessionApi.StartSessionAmazonEmrSessionApiRequest,
    options?: RequestOptions,
  ): ApiPromise<StartSessionResponse, SessionApi.StartSessionAmazonEmrSessionApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsSessionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startSessionResponseSchema },
        errorFactory: SessionApi.StartSessionAmazonEmrSessionApiError,
      },
      options,
    );
  }

  /**
   * Terminate Session
   *
   * @remarks
   * Terminates the specified session. After you terminate a session, it enters the TERMINATING
   * state and then the TERMINATED state. You can still access the Spark History Server for a
   * terminated session through the GetResourceDashboard operation.
   *
   * @returns Success
   *
   * @throws {@link SessionApi.TerminateSession2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateSession2(
    request: SessionApi.TerminateSession2Request,
    options?: RequestOptions,
  ): ApiPromise<TerminateSessionResponse, SessionApi.TerminateSession2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions/{sessionId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "sessionId", value: request.sessionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: terminateSessionResponseSchema },
        errorFactory: SessionApi.TerminateSession2Error,
      },
      options,
    );
  }
}

export namespace SessionApi {
  export type GetSessionRequest = {
    xAmzTarget: XAmzTargetAmazonEmrSessionApi;
  };

  export class GetSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSessionAmazonEmrSessionApiRequest = {
    /** The ID of the application that the session belongs to. */
    applicationId: string;
    /** The ID of the session. */
    sessionId: string;
  };

  export class GetSessionAmazonEmrSessionApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionAmazonEmrSessionApiError> = [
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

  export type ListSessionsRequest = {
    xAmzTarget: XAmzTargetListSessions;
  };

  export class ListSessionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSessionsAmazonEmrSessionApiRequest = {
    /** The ID of the application to list sessions for. */
    applicationId: string;
    /** The token for the next set of session results. */
    nextToken?: string;
    /** The maximum number of sessions to return in each page of results. */
    maxResults?: number;
    /**
     * An optional filter for session states. Note that if this filter contains multiple states, the
     * resulting list will be grouped by the state.
     */
    states?: string[];
    /** The lower bound of the option to filter by creation date and time. */
    createdAtAfter?: Date;
    /** The upper bound of the option to filter by creation date and time. */
    createdAtBefore?: Date;
  };

  export class ListSessionsAmazonEmrSessionApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSessionsAmazonEmrSessionApiError> = [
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

  export type StartSessionRequest = {
    xAmzTarget: XAmzTargetStartSession;
  };

  export class StartSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartSessionAmazonEmrSessionApiRequest = {
    /** The ID of the application on which to start the session. */
    applicationId: string;
    body?: ApplicationsSessionsRequest;
  };

  export class StartSessionAmazonEmrSessionApiError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSessionAmazonEmrSessionApiError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "emrServerlessValidationException",
        decode: { kind: "json", schema: emrServerlessValidationExceptionSchema },
      },
    ];
  }

  export type TerminateSession2Request = {
    /** The ID of the application that the session belongs to. */
    applicationId: string;
    /** The ID of the session to terminate. */
    sessionId: string;
  };

  export class TerminateSession2Error extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TerminateSession2Error> = [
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
