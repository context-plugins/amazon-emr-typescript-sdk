import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createSecurityConfigurationResponseSchema,
  type CreateSecurityConfigurationResponse,
} from "../models/create-security-configuration-response.js";
import {
  deleteSecurityConfigurationResponseSchema,
  type DeleteSecurityConfigurationResponse,
} from "../models/delete-security-configuration-response.js";
import {
  describeSecurityConfigurationResponseSchema,
  type DescribeSecurityConfigurationResponse,
} from "../models/describe-security-configuration-response.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
import {
  listSecurityConfigurationsResponseSchema,
  type ListSecurityConfigurationsResponse,
} from "../models/list-security-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  securityconfigurationsRequestSchema,
  type SecurityconfigurationsRequest,
} from "../models/securityconfigurations-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAmazonEmrSecurityConfigurationApiSchema,
  type XAmzTargetAmazonEmrSecurityConfigurationApi,
} from "../models/xamz-target-amazon-emr-security-configuration-api.js";
import {
  xAmzTargetDeleteSecurityConfigurationSchema,
  type XAmzTargetDeleteSecurityConfiguration,
} from "../models/xamz-target-delete-security-configuration.js";
import {
  xAmzTargetDescribeSecurityConfigurationSchema,
  type XAmzTargetDescribeSecurityConfiguration,
} from "../models/xamz-target-describe-security-configuration.js";
import {
  xAmzTargetListSecurityConfigurationsSchema,
  type XAmzTargetListSecurityConfigurations,
} from "../models/xamz-target-list-security-configurations.js";
import type { Servers } from "../servers.js";

export class SecurityConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Security Configuration
   *
   * @remarks
   * Creates a security configuration, which is stored in the service and can be specified when a
   * cluster is created.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfigurationApi.CreateSecurityConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecurityConfiguration(
    request: SecurityConfigurationApi.CreateSecurityConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfigurationApi.CreateSecurityConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#CreateSecurityConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonEmrSecurityConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfigurationApi.CreateSecurityConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Security Configuration
   *
   * @remarks
   * Creates a security configuration. Security configurations in Amazon EMR on EKS are templates
   * for different security setups. You can use security configurations to configure the Lake
   * Formation integration setup. You can also create a security configuration to re-use a security
   * setup each time you create a virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link
   * SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecurityConfigurationAmazonEmrSecurityConfigurationApi(
    request: SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateSecurityConfigurationResponse,
    SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/securityconfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityconfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSecurityConfigurationResponseSchema },
        errorFactory:
          SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError,
      },
      options,
    );
  }

  /**
   * Delete Security Configuration
   *
   * @remarks
   * Deletes a security configuration.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfigurationApi.DeleteSecurityConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecurityConfiguration(
    request: SecurityConfigurationApi.DeleteSecurityConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfigurationApi.DeleteSecurityConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DeleteSecurityConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteSecurityConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfigurationApi.DeleteSecurityConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Security Configuration
   *
   * @remarks
   * Deletes a security configuration.
   *
   * @returns Success
   *
   * @throws {@link
   * SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi(
    request: SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteSecurityConfigurationResponse,
    SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/securityconfigurations/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSecurityConfigurationResponseSchema },
        errorFactory:
          SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError,
      },
      options,
    );
  }

  /**
   * Describe Security Configuration
   *
   * @remarks
   * Provides the details of a security configuration by returning the configuration JSON.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfigurationApi.DescribeSecurityConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityConfiguration(
    request: SecurityConfigurationApi.DescribeSecurityConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfigurationApi.DescribeSecurityConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#DescribeSecurityConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeSecurityConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfigurationApi.DescribeSecurityConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Security Configuration
   *
   * @remarks
   * Displays detailed information about a specified security configuration. Security configurations
   * in Amazon EMR on EKS are templates for different security setups. You can use security
   * configurations to configure the Lake Formation integration setup. You can also create a
   * security configuration to re-use a security setup each time you create a virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link
   * SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityConfigurationAmazonEmrSecurityConfigurationApi(
    request: SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeSecurityConfigurationResponse,
    SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/securityconfigurations/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeSecurityConfigurationResponseSchema },
        errorFactory:
          SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError,
      },
      options,
    );
  }

  /**
   * List Security Configurations
   *
   * @remarks
   * Lists all the security configurations visible to this account, providing their creation dates
   * and times, and their names. This call returns a maximum of 50 clusters per call, but returns a
   * marker to track the paging of the cluster list across multiple ListSecurityConfigurations
   * calls.
   *
   * @returns Success
   *
   * @throws {@link SecurityConfigurationApi.ListSecurityConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityConfigurations(
    request: SecurityConfigurationApi.ListSecurityConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SecurityConfigurationApi.ListSecurityConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListSecurityConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSecurityConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SecurityConfigurationApi.ListSecurityConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Security Configurations
   *
   * @remarks
   * Lists security configurations based on a set of parameters. Security configurations in Amazon
   * EMR on EKS are templates for different security setups. You can use security configurations to
   * configure the Lake Formation integration setup. You can also create a security configuration to
   * re-use a security setup each time you create a virtual cluster.
   *
   * @returns Success
   *
   * @throws {@link
   * SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityConfigurationsAmazonEmrSecurityConfigurationApi(
    request: SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListSecurityConfigurationsResponse,
    SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/securityconfigurations"),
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
        success: { kind: "json", schema: listSecurityConfigurationsResponseSchema },
        errorFactory:
          SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError,
      },
      options,
    );
  }
}

export namespace SecurityConfigurationApi {
  export type CreateSecurityConfigurationRequest = {
    xAmzTarget: XAmzTargetAmazonEmrSecurityConfigurationApi;
  };

  export class CreateSecurityConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest = {
    body?: SecurityconfigurationsRequest;
  };

  export class CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError> =
      [
        {
          on: 500,
          kind: "emrContainersInternalServerException",
          decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
        },
        { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      ];
  }

  export type DeleteSecurityConfigurationRequest = {
    xAmzTarget: XAmzTargetDeleteSecurityConfiguration;
  };

  export class DeleteSecurityConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest = {
    /** The ID of the security configuration to delete. */
    id: string;
  };

  export class DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError> =
      [
        {
          on: 500,
          kind: "emrContainersInternalServerException",
          decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
        },
        { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      ];
  }

  export type DescribeSecurityConfigurationRequest = {
    xAmzTarget: XAmzTargetDescribeSecurityConfiguration;
  };

  export class DescribeSecurityConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSecurityConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest = {
    /** The ID of the security configuration. */
    id: string;
  };

  export class DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError> =
      [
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

  export type ListSecurityConfigurationsRequest = {
    xAmzTarget: XAmzTargetListSecurityConfigurations;
  };

  export class ListSecurityConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityConfigurationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiRequest = {
    /** The date and time after which the security configuration was created. */
    createdAfter?: Date;
    /** The date and time before which the security configuration was created. */
    createdBefore?: Date;
    /** The maximum number of security configurations the operation can list. */
    maxResults?: number;
    /** The token for the next set of security configurations to return. */
    nextToken?: string;
  };

  export class ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError> =
      [
        {
          on: 500,
          kind: "emrContainersInternalServerException",
          decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
        },
        { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      ];
  }
}
