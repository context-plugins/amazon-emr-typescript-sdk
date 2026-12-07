import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonEmrClustersApiSchema,
  type XAmzTargetAmazonEmrClustersApi,
} from "../models/xamz-target-amazon-emr-clusters-api.js";
import {
  xAmzTargetListClustersSchema,
  type XAmzTargetListClusters,
} from "../models/xamz-target-list-clusters.js";
import {
  xAmzTargetModifyClusterSchema,
  type XAmzTargetModifyCluster,
} from "../models/xamz-target-modify-cluster.js";
import { xAmzTargetRunJobFlowSchema, type XAmzTargetRunJobFlow } from "../models/xamz-target-run-job-flow.js";
import type { Servers } from "../servers.js";

export class Clusters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Cluster
   *
   * @remarks
   * Provides cluster-level details including status, hardware and software configuration, VPC
   * settings, and so on.
   *
   * @returns Success
   *
   * @throws {@link Clusters.DescribeClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCluster(
    request: Clusters.DescribeClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Clusters.DescribeClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#DescribeCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAmazonEmrClustersApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Clusters.DescribeClusterError,
      },
      options,
    );
  }

  /**
   * List Clusters
   *
   * @remarks
   * Provides the status of all clusters visible to this Amazon Web Services account. Allows you to
   * filter the list of clusters based on certain criteria; for example, filtering by cluster
   * creation date and time or by status. This call returns a maximum of 50 clusters in unsorted
   * order per call, but returns a marker to track the paging of the cluster list across multiple
   * ListClusters calls.
   *
   * @returns Success
   *
   * @throws {@link Clusters.ListClustersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listClusters(
    request: Clusters.ListClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Clusters.ListClustersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ListClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListClustersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Clusters.ListClustersError,
      },
      options,
    );
  }

  /**
   * Modify Cluster
   *
   * @remarks
   * Modifies the number of steps that can be executed concurrently for the cluster specified using
   * ClusterID.
   *
   * @returns Success
   *
   * @throws {@link Clusters.ModifyClusterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyCluster(
    request: Clusters.ModifyClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Clusters.ModifyClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrAutoTerminationPolicyApi("/#ModifyCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyClusterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Clusters.ModifyClusterError,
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
   * @throws {@link Clusters.RunJobFlowError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runJobFlow(
    request: Clusters.RunJobFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Clusters.RunJobFlowError> {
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
        errorFactory: Clusters.RunJobFlowError,
      },
      options,
    );
  }
}

export namespace Clusters {
  export type DescribeClusterRequest = {
    xAmzTarget: XAmzTargetAmazonEmrClustersApi;
  };

  export class DescribeClusterError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeClusterError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListClustersRequest = {
    xAmzTarget: XAmzTargetListClusters;
  };

  export class ListClustersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListClustersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyClusterRequest = {
    xAmzTarget: XAmzTargetModifyCluster;
  };

  export class ModifyClusterError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyClusterError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RunJobFlowRequest = {
    xAmzTarget: XAmzTargetRunJobFlow;
  };

  export class RunJobFlowError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RunJobFlowError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
