import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  emrContainersInternalServerExceptionSchema,
  type EmrContainersInternalServerException,
} from "../models/emr-containers-internal-server-exception.js";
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
  getDashboardForJobRunResponseSchema,
  type GetDashboardForJobRunResponse,
} from "../models/get-dashboard-for-job-run-response.js";
import {
  getManagedEndpointSessionCredentialsResponseSchema,
  type GetManagedEndpointSessionCredentialsResponse,
} from "../models/get-managed-endpoint-session-credentials-response.js";
import {
  getResourceDashboardResponseSchema,
  type GetResourceDashboardResponse,
} from "../models/get-resource-dashboard-response.js";
import {
  getSessionEndpointResponseSchema,
  type GetSessionEndpointResponse,
} from "../models/get-session-endpoint-response.js";
import {
  listJobRunAttemptsResponseSchema,
  type ListJobRunAttemptsResponse,
} from "../models/list-job-run-attempts-response.js";
import {
  requestThrottledExceptionSchema,
  type RequestThrottledException,
} from "../models/request-throttled-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  virtualclustersEndpointsCredentialsRequestSchema,
  type VirtualclustersEndpointsCredentialsRequest,
} from "../models/virtualclusters-endpoints-credentials-request.js";
import {
  xAmzTargetAddJobFlowStepsSchema,
  type XAmzTargetAddJobFlowSteps,
} from "../models/xamz-target-add-job-flow-steps.js";
import { xAmzTargetAddTagsSchema, type XAmzTargetAddTags } from "../models/xamz-target-add-tags.js";
import {
  xAmzTargetAmazonEmrOperationsApiSchema,
  type XAmzTargetAmazonEmrOperationsApi,
} from "../models/xamz-target-amazon-emr-operations-api.js";
import {
  xAmzTargetCreatePersistentAppUiSchema,
  type XAmzTargetCreatePersistentAppUi,
} from "../models/xamz-target-create-persistent-app-ui.js";
import {
  xAmzTargetDescribeJobFlowsSchema,
  type XAmzTargetDescribeJobFlows,
} from "../models/xamz-target-describe-job-flows.js";
import {
  xAmzTargetDescribePersistentAppUiSchema,
  type XAmzTargetDescribePersistentAppUi,
} from "../models/xamz-target-describe-persistent-app-ui.js";
import {
  xAmzTargetDescribeReleaseLabelSchema,
  type XAmzTargetDescribeReleaseLabel,
} from "../models/xamz-target-describe-release-label.js";
import {
  xAmzTargetGetBlockPublicAccessConfigurationSchema,
  type XAmzTargetGetBlockPublicAccessConfiguration,
} from "../models/xamz-target-get-block-public-access-configuration.js";
import {
  xAmzTargetGetClusterSessionCredentialsSchema,
  type XAmzTargetGetClusterSessionCredentials,
} from "../models/xamz-target-get-cluster-session-credentials.js";
import {
  xAmzTargetGetPersistentAppUiPresignedUrlSchema,
  type XAmzTargetGetPersistentAppUiPresignedUrl,
} from "../models/xamz-target-get-persistent-app-ui-presigned-url.js";
import {
  xAmzTargetGetSessionEndpointSchema,
  type XAmzTargetGetSessionEndpoint,
} from "../models/xamz-target-get-session-endpoint.js";
import {
  xAmzTargetListBootstrapActionsSchema,
  type XAmzTargetListBootstrapActions,
} from "../models/xamz-target-list-bootstrap-actions.js";
import {
  xAmzTargetListInstancesSchema,
  type XAmzTargetListInstances,
} from "../models/xamz-target-list-instances.js";
import {
  xAmzTargetListReleaseLabelsSchema,
  type XAmzTargetListReleaseLabels,
} from "../models/xamz-target-list-release-labels.js";
import {
  xAmzTargetListSupportedInstanceTypesSchema,
  type XAmzTargetListSupportedInstanceTypes,
} from "../models/xamz-target-list-supported-instance-types.js";
import {
  xAmzTargetPutAutoScalingPolicySchema,
  type XAmzTargetPutAutoScalingPolicy,
} from "../models/xamz-target-put-auto-scaling-policy.js";
import {
  xAmzTargetPutBlockPublicAccessConfigurationSchema,
  type XAmzTargetPutBlockPublicAccessConfiguration,
} from "../models/xamz-target-put-block-public-access-configuration.js";
import {
  xAmzTargetRemoveAutoScalingPolicySchema,
  type XAmzTargetRemoveAutoScalingPolicy,
} from "../models/xamz-target-remove-auto-scaling-policy.js";
import { xAmzTargetRemoveTagsSchema, type XAmzTargetRemoveTags } from "../models/xamz-target-remove-tags.js";
import { xAmzTargetRunJobFlowSchema, type XAmzTargetRunJobFlow } from "../models/xamz-target-run-job-flow.js";
import {
  xAmzTargetSetKeepJobFlowAliveWhenNoStepsSchema,
  type XAmzTargetSetKeepJobFlowAliveWhenNoSteps,
} from "../models/xamz-target-set-keep-job-flow-alive-when-no-steps.js";
import {
  xAmzTargetSetTerminationProtectionSchema,
  type XAmzTargetSetTerminationProtection,
} from "../models/xamz-target-set-termination-protection.js";
import {
  xAmzTargetSetUnhealthyNodeReplacementSchema,
  type XAmzTargetSetUnhealthyNodeReplacement,
} from "../models/xamz-target-set-unhealthy-node-replacement.js";
import {
  xAmzTargetSetVisibleToAllUsersSchema,
  type XAmzTargetSetVisibleToAllUsers,
} from "../models/xamz-target-set-visible-to-all-users.js";
import {
  xAmzTargetTerminateJobFlowsSchema,
  type XAmzTargetTerminateJobFlows,
} from "../models/xamz-target-terminate-job-flows.js";
import {
  xAmzTargetTerminateSessionSchema,
  type XAmzTargetTerminateSession,
} from "../models/xamz-target-terminate-session.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Job Flow Steps
   *
   * @remarks
   * AddJobFlowSteps adds new steps to a running cluster. A maximum of 256 steps are allowed in each
   * job flow. If your cluster is long-running (such as a Hive data warehouse) or complex, you may
   * require more than 256 steps to process your data. You can bypass the 256-step limitation in
   * various ways, including using SSH to connect to the master node and submitting queries directly
   * to the software running on the master node, such as Hive and Hadoop. A step specifies the
   * location of a JAR file stored either on the master node of the cluster or in Amazon S3. Each
   * step is performed by the main function of the main class of the JAR file. The main class can be
   * specified either in the manifest of the JAR or by using the MainFunction parameter of the step.
   * Amazon EMR executes each step in the order listed. For a step to be considered complete, the
   * main function must exit with a zero exit code and all Hadoop jobs started while the step was
   * running must have completed and run successfully. You can only add steps to a cluster that is
   * in one of the following states: STARTING, BOOTSTRAPPING, RUNNING, or WAITING. The string values
   * passed into HadoopJarStep object cannot exceed a total of 10240 charact
   *
   * @returns Success
   *
   * @throws {@link Operations.AddJobFlowStepsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addJobFlowSteps(
    request: Operations.AddJobFlowStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddJobFlowStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#AddJobFlowSteps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAddJobFlowStepsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddJobFlowStepsError,
      },
      options,
    );
  }

  /**
   * Add Tags
   *
   * @remarks
   * Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it
   * easier to associate resources in various ways, such as grouping clusters to track your Amazon
   * EMR resource allocation costs. For more information, see Tag Clusters.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addTags(
    request: Operations.AddTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#AddTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAddTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddTagsError,
      },
      options,
    );
  }

  /**
   * Create Persistent App UI
   *
   * @remarks
   * Creates a persistent application user interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePersistentAppUiError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPersistentAppUi(
    request: Operations.CreatePersistentAppUiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreatePersistentAppUiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#CreatePersistentAppUI"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreatePersistentAppUiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreatePersistentAppUiError,
      },
      options,
    );
  }

  /**
   * Describe Job Flows
   *
   * @remarks
   * This API is no longer supported and will eventually be removed. We recommend you use
   * ListClusters, DescribeCluster, ListSteps, ListInstanceGroups and ListBootstrapActions instead.
   * DescribeJobFlows returns a list of job flows that match all of the supplied parameters. The
   * parameters can include a list of job flow IDs, job flow states, and restrictions on job flow
   * creation date and time. Regardless of supplied parameters, only job flows created within the
   * last two months are returned. If no parameters are supplied, then job flows matching either of
   * the following criteria are returned: Job flows created and completed in the last two weeks Job
   * flows created within the last two months that are in one of the following states: RUNNING,
   * WAITING, SHUTTING_DOWN, STARTING Amazon EMR can return a maximum of 512 job flow descriptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeJobFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  describeJobFlows(
    request: Operations.DescribeJobFlowsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeJobFlowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeJobFlows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeJobFlowsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeJobFlowsError,
      },
      options,
    );
  }

  /**
   * Describe Persistent App UI
   *
   * @remarks
   * Describes a persistent application user interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribePersistentAppUiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePersistentAppUi(
    request: Operations.DescribePersistentAppUiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribePersistentAppUiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribePersistentAppUI"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePersistentAppUiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribePersistentAppUiError,
      },
      options,
    );
  }

  /**
   * Describe Release Label
   *
   * @remarks
   * Provides Amazon EMR release label details, such as the releases available the Region where the
   * API request is run, and the available applications for a specific Amazon EMR release label. Can
   * also list Amazon EMR releases that support a specified version of Spark.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeReleaseLabelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReleaseLabel(
    request: Operations.DescribeReleaseLabelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeReleaseLabelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeReleaseLabel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeReleaseLabelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeReleaseLabelError,
      },
      options,
    );
  }

  /**
   * Get Block Public Access Configuration
   *
   * @remarks
   * Returns the Amazon EMR block public access configuration for your Amazon Web Services account
   * in the current Region. For more information see Configure Block Public Access for Amazon EMR in
   * the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBlockPublicAccessConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBlockPublicAccessConfiguration(
    request: Operations.GetBlockPublicAccessConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetBlockPublicAccessConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#GetBlockPublicAccessConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetBlockPublicAccessConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetBlockPublicAccessConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Cluster Session Credentials
   *
   * @remarks
   * Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role
   * and used by a cluster with fine-grained access control activated. You can use these credentials
   * to connect to cluster endpoints that support username and password authentication.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetClusterSessionCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClusterSessionCredentials(
    request: Operations.GetClusterSessionCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetClusterSessionCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetClusterSessionCredentials"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetClusterSessionCredentialsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetClusterSessionCredentialsError,
      },
      options,
    );
  }

  /**
   * Get Dashboard For Job Run
   *
   * @remarks
   * Creates and returns a URL that you can use to access the application UIs for a job run. For
   * jobs in a running state, the application UI is a live user interface such as the Spark or Tez
   * web UI. For completed jobs, the application UI is a persistent application user interface such
   * as the Spark History Server or persistent Tez UI. The URL is valid for one hour after you
   * generate it. To access the application UI after that hour elapses, you must invoke the API
   * again to generate a new URL.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDashboardForJobRunError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDashboardForJobRun(
    request: Operations.GetDashboardForJobRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDashboardForJobRunResponse, Operations.GetDashboardForJobRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns/{jobRunId}/dashboard"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "jobRunId", value: request.jobRunId, schema: s.string() },
        ],
        query: [
          { name: "attempt", value: request.attempt, schema: s.optional(s.int()) },
          {
            name: "accessSystemProfileLogs",
            value: request.accessSystemProfileLogs,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDashboardForJobRunResponseSchema },
        errorFactory: Operations.GetDashboardForJobRunError,
      },
      options,
    );
  }

  /**
   * Get Managed Endpoint Session Credentials
   *
   * @remarks
   * Generate a session token to connect to a managed endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetManagedEndpointSessionCredentialsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getManagedEndpointSessionCredentials(
    request: Operations.GetManagedEndpointSessionCredentialsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetManagedEndpointSessionCredentialsResponse,
    Operations.GetManagedEndpointSessionCredentialsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi(
          "/virtualclusters/{virtualClusterIdentifier}/endpoints/{endpointIdentifier}/credentials",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "endpointIdentifier", value: request.endpointIdentifier, schema: s.string() },
          { name: "virtualClusterIdentifier", value: request.virtualClusterIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => virtualclustersEndpointsCredentialsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getManagedEndpointSessionCredentialsResponseSchema },
        errorFactory: Operations.GetManagedEndpointSessionCredentialsError,
      },
      options,
    );
  }

  /**
   * Get On Cluster App UIPresigned URL
   *
   * @remarks
   * The presigned URL properties for the cluster's application user interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOnClusterAppUiPresignedUrlError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOnClusterAppUiPresignedUrl(
    request: Operations.GetOnClusterAppUiPresignedUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOnClusterAppUiPresignedUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#GetOnClusterAppUIPresignedURL",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonEmrOperationsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOnClusterAppUiPresignedUrlError,
      },
      options,
    );
  }

  /**
   * Get Persistent App UIPresigned URL
   *
   * @remarks
   * The presigned URL properties for the cluster's application user interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPersistentAppUiPresignedUrlError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPersistentAppUiPresignedUrl(
    request: Operations.GetPersistentAppUiPresignedUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPersistentAppUiPresignedUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#GetPersistentAppUIPresignedURL",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPersistentAppUiPresignedUrlSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPersistentAppUiPresignedUrlError,
      },
      options,
    );
  }

  /**
   * Get Resource Dashboard
   *
   * @remarks
   * Returns a URL that you can use to access the application UIs for a specified resource, such as
   * a session. For resources in a running state, the application UI is a live user interface such
   * as the Spark web UI. For terminated resources, the application UI is a persistent application
   * user interface such as the Spark History Server. The URL is valid for one hour after you
   * generate it. To access the application UI after that hour elapses, you must invoke the API
   * again to generate a new URL.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourceDashboardError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceDashboard(
    request: Operations.GetResourceDashboardRequest,
    options?: RequestOptions,
  ): ApiPromise<GetResourceDashboardResponse, Operations.GetResourceDashboardError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/dashboard"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "resourceId", value: request.resourceId, schema: s.string() },
          { name: "resourceType", value: request.resourceType, schema: s.string() },
          {
            name: "accessSystemProfileLogs",
            value: request.accessSystemProfileLogs,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getResourceDashboardResponseSchema },
        errorFactory: Operations.GetResourceDashboardError,
      },
      options,
    );
  }

  /**
   * Get Session Endpoint
   *
   * @remarks
   * Returns the Spark Connect endpoint URL and a time-limited authentication token for the
   * specified session. Use the endpoint and token to connect a PySpark client to the session. Call
   * this operation again when the token expires to obtain a new one.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionEndpoint2(
    request: Operations.GetSessionEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSessionEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#GetSessionEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSessionEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSessionEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Get Session Endpoint
   *
   * @remarks
   * Returns the session endpoint URL and a time-limited authentication token for the specified
   * session. Use the endpoint and token to connect a client to the session. Call this operation
   * again when the authentication token expires to obtain a new token.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSessionEndpointAmazonEmrOperationsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSessionEndpointAmazonEmrOperationsApi(
    request: Operations.GetSessionEndpointAmazonEmrOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSessionEndpointResponse, Operations.GetSessionEndpointAmazonEmrOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/sessions/{sessionId}/endpoint"),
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
        success: { kind: "json", schema: getSessionEndpointResponseSchema },
        errorFactory: Operations.GetSessionEndpointAmazonEmrOperationsApiError,
      },
      options,
    );
  }

  /**
   * List Bootstrap Actions
   *
   * @remarks
   * Provides information about the bootstrap actions associated with a cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBootstrapActionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBootstrapActions(
    request: Operations.ListBootstrapActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBootstrapActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListBootstrapActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBootstrapActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBootstrapActionsError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @remarks
   * Provides information for all active Amazon EC2 instances and Amazon EC2 instances terminated in
   * the last 30 days, up to a maximum of 2,000. Amazon EC2 instances in any of the following states
   * are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstances(
    request: Operations.ListInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListInstancesError,
      },
      options,
    );
  }

  /**
   * List Job Run Attempts
   *
   * @remarks
   * Lists all attempt of a job run.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListJobRunAttemptsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobRunAttempts(
    request: Operations.ListJobRunAttemptsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobRunAttemptsResponse, Operations.ListJobRunAttemptsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/applications/{applicationId}/jobruns/{jobRunId}/attempts"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "applicationId", value: request.applicationId, schema: s.string() },
          { name: "jobRunId", value: request.jobRunId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobRunAttemptsResponseSchema },
        errorFactory: Operations.ListJobRunAttemptsError,
      },
      options,
    );
  }

  /**
   * List Release Labels
   *
   * @remarks
   * Retrieves release labels of Amazon EMR services in the Region where the API is called.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListReleaseLabelsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listReleaseLabels(
    request: Operations.ListReleaseLabelsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListReleaseLabelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListReleaseLabels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListReleaseLabelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListReleaseLabelsError,
      },
      options,
    );
  }

  /**
   * List Supported Instance Types
   *
   * @remarks
   * A list of the instance types that Amazon EMR supports. You can filter the list by Amazon Web
   * Services Region and Amazon EMR release.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSupportedInstanceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSupportedInstanceTypes(
    request: Operations.ListSupportedInstanceTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListSupportedInstanceTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListSupportedInstanceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSupportedInstanceTypesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListSupportedInstanceTypesError,
      },
      options,
    );
  }

  /**
   * Put Auto Scaling Policy
   *
   * @remarks
   * Creates or updates an automatic scaling policy for a core instance group or task instance group
   * in an Amazon EMR cluster. The automatic scaling policy defines how an instance group
   * dynamically adds and terminates Amazon EC2 instances in response to the value of a CloudWatch
   * metric.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAutoScalingPolicy(
    request: Operations.PutAutoScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#PutAutoScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAutoScalingPolicySchema },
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
   * Put Block Public Access Configuration
   *
   * @remarks
   * Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services
   * account in the current Region. For more information see Configure Block Public Access for
   * Amazon EMR in the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutBlockPublicAccessConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putBlockPublicAccessConfiguration(
    request: Operations.PutBlockPublicAccessConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutBlockPublicAccessConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#PutBlockPublicAccessConfiguration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutBlockPublicAccessConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutBlockPublicAccessConfigurationError,
      },
      options,
    );
  }

  /**
   * Remove Auto Scaling Policy
   *
   * @remarks
   * Removes an automatic scaling policy from a specified instance group within an Amazon EMR
   * cluster.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeAutoScalingPolicy(
    request: Operations.RemoveAutoScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#RemoveAutoScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRemoveAutoScalingPolicySchema,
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
   * Remove Tags
   *
   * @remarks
   * Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it
   * easier to associate resources in various ways, such as grouping clusters to track your Amazon
   * EMR resource allocation costs. For more information, see Tag Clusters. The following example
   * removes the stack tag with value Prod from a cluster:
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeTags(
    request: Operations.RemoveTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#RemoveTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveTagsError,
      },
      options,
    );
  }

  /**
   * Run Job Flow
   *
   * @remarks
   * RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps
   * specified. After the steps complete, the cluster stops and the HDFS partition is lost. To
   * prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If
   * the JobFlowInstancesConfig KeepJobFlowAliveWhenNoSteps parameter is set to TRUE, the cluster
   * transitions to the WAITING state rather than shutting down after the steps have completed. For
   * additional protection, you can set the JobFlowInstancesConfig TerminationProtected parameter to
   * TRUE to lock the cluster and prevent it from being terminated by API call, user intervention,
   * or in the event of a job flow error. A maximum of 256 steps are allowed in each job flow. If
   * your cluster is long-running (such as a Hive data warehouse) or complex, you may require more
   * than 256 steps to process your data. You can bypass the 256-step limitation in various ways,
   * including using the SSH shell to connect to the master node and submitting queries directly to
   * the software running on the master node, such as Hive and Hadoop. For long-running clusters, we
   * recommend that you periodically store your results. The instance fleets co
   *
   * @returns Success
   *
   * @throws {@link Operations.RunJobFlow2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runJobFlow2(
    request: Operations.RunJobFlow2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RunJobFlow2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#RunJobFlow"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRunJobFlowSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RunJobFlow2Error,
      },
      options,
    );
  }

  /**
   * Set Keep Job Flow Alive When No Steps
   *
   * @remarks
   * You can use the SetKeepJobFlowAliveWhenNoSteps to configure a cluster (job flow) to terminate
   * after the step execution, i.e., all your steps are executed. If you want a transient cluster
   * that shuts down after the last of the current executing steps are completed, you can configure
   * SetKeepJobFlowAliveWhenNoSteps to false. If you want a long running cluster, configure
   * SetKeepJobFlowAliveWhenNoSteps to true. For more information, see Managing Cluster Termination
   * in the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetKeepJobFlowAliveWhenNoStepsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setKeepJobFlowAliveWhenNoSteps(
    request: Operations.SetKeepJobFlowAliveWhenNoStepsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetKeepJobFlowAliveWhenNoStepsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi(
          "/#SetKeepJobFlowAliveWhenNoSteps",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetKeepJobFlowAliveWhenNoStepsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetKeepJobFlowAliveWhenNoStepsError,
      },
      options,
    );
  }

  /**
   * Set Termination Protection
   *
   * @remarks
   * SetTerminationProtection locks a cluster (job flow) so the Amazon EC2 instances in the cluster
   * cannot be terminated by user intervention, an API call, or in the event of a job-flow error.
   * The cluster still terminates upon successful completion of the job flow. Calling
   * SetTerminationProtection on a cluster is similar to calling the Amazon EC2
   * DisableAPITermination API on all Amazon EC2 instances in a cluster. SetTerminationProtection is
   * used to prevent accidental termination of a cluster and to ensure that in the event of an
   * error, the instances persist so that you can recover any data stored in their ephemeral
   * instance storage. To terminate a cluster that has been locked by setting
   * SetTerminationProtection to true, you must first unlock the job flow by a subsequent call to
   * SetTerminationProtection in which you set the value to false. For more information, see
   * Managing Cluster Termination in the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetTerminationProtectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setTerminationProtection(
    request: Operations.SetTerminationProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetTerminationProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#SetTerminationProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetTerminationProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetTerminationProtectionError,
      },
      options,
    );
  }

  /**
   * Set Unhealthy Node Replacement
   *
   * @remarks
   * Specify whether to enable unhealthy node replacement, which lets Amazon EMR gracefully replace
   * core nodes on a cluster if any nodes become unhealthy. For example, a node becomes unhealthy if
   * disk usage is above 90%. If unhealthy node replacement is on and TerminationProtected are off,
   * Amazon EMR immediately terminates the unhealthy core nodes. To use unhealthy node replacement
   * and retain unhealthy core nodes, use to turn on termination protection. In such cases, Amazon
   * EMR adds the unhealthy nodes to a denylist, reducing job interruptions and failures. If
   * unhealthy node replacement is on, Amazon EMR notifies YARN and other applications on the
   * cluster to stop scheduling tasks with these nodes, moves the data, and then terminates the
   * nodes. For more information, see graceful node replacement in the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetUnhealthyNodeReplacementError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUnhealthyNodeReplacement(
    request: Operations.SetUnhealthyNodeReplacementRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetUnhealthyNodeReplacementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#SetUnhealthyNodeReplacement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetUnhealthyNodeReplacementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetUnhealthyNodeReplacementError,
      },
      options,
    );
  }

  /**
   * Set Visible To All Users
   *
   * @remarks
   * The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all
   * users in your account. To restrict cluster access using an IAM policy, see Identity and Access
   * Management for Amazon EMR. Sets the Cluster$VisibleToAllUsers value for an Amazon EMR cluster.
   * When true, IAM principals in the Amazon Web Services account can perform Amazon EMR cluster
   * actions that their IAM policies allow. When false, only the IAM principal that created the
   * cluster and the Amazon Web Services account root user can perform Amazon EMR actions on the
   * cluster, regardless of IAM permissions policies attached to other IAM principals. This action
   * works on running clusters. When you create a cluster, use the RunJobFlowInput$VisibleToAllUsers
   * parameter. For more information, see Understanding the Amazon EMR Cluster VisibleToAllUsers
   * Setting in the Amazon EMR Management Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetVisibleToAllUsersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setVisibleToAllUsers(
    request: Operations.SetVisibleToAllUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetVisibleToAllUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#SetVisibleToAllUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetVisibleToAllUsersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetVisibleToAllUsersError,
      },
      options,
    );
  }

  /**
   * Start Application
   *
   * @remarks
   * Starts a specified application and initializes initial capacity if configured.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startApplication(
    request: Operations.StartApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StartApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StartApplicationError,
      },
      options,
    );
  }

  /**
   * Stop Application
   *
   * @remarks
   * Stops a specified application and releases initial capacity if configured. All scheduled and
   * running jobs must be completed or cancelled before stopping an application.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopApplication(
    request: Operations.StopApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.StopApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/applications/{applicationId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "applicationId", value: request.applicationId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.StopApplicationError,
      },
      options,
    );
  }

  /**
   * Terminate Job Flows
   *
   * @remarks
   * TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any
   * step not yet completed is canceled and the Amazon EC2 instances on which the cluster is running
   * are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was
   * specified when the cluster was created. The maximum number of clusters allowed is 10. The call
   * to TerminateJobFlows is asynchronous. Depending on the configuration of the cluster, it may
   * take up to 1-5 minutes for the cluster to completely terminate and release allocated resources,
   * such as Amazon EC2 instances.
   *
   * @returns Success
   *
   * @throws {@link Operations.TerminateJobFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateJobFlows(
    request: Operations.TerminateJobFlowsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TerminateJobFlowsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#TerminateJobFlows"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTerminateJobFlowsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TerminateJobFlowsError,
      },
      options,
    );
  }

  /**
   * Terminate Session
   *
   * @remarks
   * Terminates an active session. After you call this operation, the session enters the TERMINATING
   * state and then transitions to TERMINATED.
   *
   * @returns Success
   *
   * @throws {@link Operations.TerminateSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  terminateSession(
    request: Operations.TerminateSessionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TerminateSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#TerminateSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTerminateSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TerminateSessionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddJobFlowStepsRequest = {
    xAmzTarget: XAmzTargetAddJobFlowSteps;
  };

  export class AddJobFlowStepsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddJobFlowStepsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AddTagsRequest = {
    xAmzTarget: XAmzTargetAddTags;
  };

  export class AddTagsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreatePersistentAppUiRequest = {
    xAmzTarget: XAmzTargetCreatePersistentAppUi;
  };

  export class CreatePersistentAppUiError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePersistentAppUiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeJobFlowsRequest = {
    xAmzTarget: XAmzTargetDescribeJobFlows;
  };

  export class DescribeJobFlowsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeJobFlowsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribePersistentAppUiRequest = {
    xAmzTarget: XAmzTargetDescribePersistentAppUi;
  };

  export class DescribePersistentAppUiError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePersistentAppUiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReleaseLabelRequest = {
    xAmzTarget: XAmzTargetDescribeReleaseLabel;
  };

  export class DescribeReleaseLabelError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReleaseLabelError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBlockPublicAccessConfigurationRequest = {
    xAmzTarget: XAmzTargetGetBlockPublicAccessConfiguration;
  };

  export class GetBlockPublicAccessConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetBlockPublicAccessConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetClusterSessionCredentialsRequest = {
    xAmzTarget: XAmzTargetGetClusterSessionCredentials;
  };

  export class GetClusterSessionCredentialsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetClusterSessionCredentialsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDashboardForJobRunRequest = {
    /** The ID of the application. */
    applicationId: string;
    /** The ID of the job run. */
    jobRunId: string;
    /**
     * An optimal parameter that indicates the amount of attempts for the job. If not specified,
     * this value defaults to the attempt of the latest job.
     */
    attempt?: number;
    /** Allows access to system profile logs for Lake Formation-enabled jobs. Default is false. */
    accessSystemProfileLogs?: boolean;
  };

  export class GetDashboardForJobRunError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDashboardForJobRunError> = [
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

  export type GetManagedEndpointSessionCredentialsRequest = {
    /** The ARN of the managed endpoint for which the request is submitted. */
    endpointIdentifier: string;
    /** The ARN of the Virtual Cluster which the Managed Endpoint belongs to. */
    virtualClusterIdentifier: string;
    body?: VirtualclustersEndpointsCredentialsRequest;
  };

  export class GetManagedEndpointSessionCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"requestThrottledException", RequestThrottledException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetManagedEndpointSessionCredentialsError> = [
      {
        on: 500,
        kind: "emrContainersInternalServerException",
        decode: { kind: "json", schema: emrContainersInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "requestThrottledException",
        decode: { kind: "json", schema: requestThrottledExceptionSchema },
      },
    ];
  }

  export type GetOnClusterAppUiPresignedUrlRequest = {
    xAmzTarget: XAmzTargetAmazonEmrOperationsApi;
  };

  export class GetOnClusterAppUiPresignedUrlError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetOnClusterAppUiPresignedUrlError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPersistentAppUiPresignedUrlRequest = {
    xAmzTarget: XAmzTargetGetPersistentAppUiPresignedUrl;
  };

  export class GetPersistentAppUiPresignedUrlError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPersistentAppUiPresignedUrlError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourceDashboardRequest = {
    /** The ID of the application that the resource belongs to. */
    applicationId: string;
    /** The ID of the resource. */
    resourceId: string;
    /** The type of resource to access the dashboard for. Currently, only Session is supported. */
    resourceType: string;
    /**
     * Allows access to system profile logs for Lake Formation-enabled sessions. Default is false.
     */
    accessSystemProfileLogs?: boolean;
  };

  export class GetResourceDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceDashboardError> = [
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

  export type GetSessionEndpoint2Request = {
    xAmzTarget: XAmzTargetGetSessionEndpoint;
  };

  export class GetSessionEndpoint2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionEndpoint2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSessionEndpointAmazonEmrOperationsApiRequest = {
    /** The ID of the application that the session belongs to. */
    applicationId: string;
    /** The ID of the session. */
    sessionId: string;
  };

  export class GetSessionEndpointAmazonEmrOperationsApiError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSessionEndpointAmazonEmrOperationsApiError> = [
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

  export type ListBootstrapActionsRequest = {
    xAmzTarget: XAmzTargetListBootstrapActions;
  };

  export class ListBootstrapActionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBootstrapActionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInstancesRequest = {
    xAmzTarget: XAmzTargetListInstances;
  };

  export class ListInstancesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstancesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListJobRunAttemptsRequest = {
    /** The ID of the application for which to list job runs. */
    applicationId: string;
    /** The ID of the job run to list. */
    jobRunId: string;
    /** The token for the next set of job run attempt results. */
    nextToken?: string;
    /** The maximum number of job run attempts to list. */
    maxResults?: number;
  };

  export class ListJobRunAttemptsError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobRunAttemptsError> = [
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

  export type ListReleaseLabelsRequest = {
    xAmzTarget: XAmzTargetListReleaseLabels;
  };

  export class ListReleaseLabelsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListReleaseLabelsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSupportedInstanceTypesRequest = {
    xAmzTarget: XAmzTargetListSupportedInstanceTypes;
  };

  export class ListSupportedInstanceTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSupportedInstanceTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAutoScalingPolicyRequest = {
    xAmzTarget: XAmzTargetPutAutoScalingPolicy;
  };

  export type PutBlockPublicAccessConfigurationRequest = {
    xAmzTarget: XAmzTargetPutBlockPublicAccessConfiguration;
  };

  export class PutBlockPublicAccessConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutBlockPublicAccessConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveAutoScalingPolicyRequest = {
    xAmzTarget: XAmzTargetRemoveAutoScalingPolicy;
  };

  export type RemoveTagsRequest = {
    xAmzTarget: XAmzTargetRemoveTags;
  };

  export class RemoveTagsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RunJobFlow2Request = {
    xAmzTarget: XAmzTargetRunJobFlow;
  };

  export class RunJobFlow2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RunJobFlow2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetKeepJobFlowAliveWhenNoStepsRequest = {
    xAmzTarget: XAmzTargetSetKeepJobFlowAliveWhenNoSteps;
  };

  export class SetKeepJobFlowAliveWhenNoStepsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetKeepJobFlowAliveWhenNoStepsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetTerminationProtectionRequest = {
    xAmzTarget: XAmzTargetSetTerminationProtection;
  };

  export class SetTerminationProtectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetTerminationProtectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetUnhealthyNodeReplacementRequest = {
    xAmzTarget: XAmzTargetSetUnhealthyNodeReplacement;
  };

  export class SetUnhealthyNodeReplacementError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetUnhealthyNodeReplacementError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetVisibleToAllUsersRequest = {
    xAmzTarget: XAmzTargetSetVisibleToAllUsers;
  };

  export class SetVisibleToAllUsersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetVisibleToAllUsersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartApplicationRequest = {
    /** The ID of the application to start. */
    applicationId: string;
  };

  export class StartApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartApplicationError> = [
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

  export type StopApplicationRequest = {
    /** The ID of the application to stop. */
    applicationId: string;
  };

  export class StopApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"emrServerlessInternalServerException", EmrServerlessInternalServerException>
      | Declared<"emrServerlessResourceNotFoundException", EmrServerlessResourceNotFoundException>
      | Declared<"emrServerlessValidationException", EmrServerlessValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopApplicationError> = [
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

  export type TerminateJobFlowsRequest = {
    xAmzTarget: XAmzTargetTerminateJobFlows;
  };

  export class TerminateJobFlowsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TerminateJobFlowsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TerminateSessionRequest = {
    xAmzTarget: XAmzTargetTerminateSession;
  };

  export class TerminateSessionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TerminateSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
