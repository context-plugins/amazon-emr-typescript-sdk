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
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "../models/list-tags-for-resource-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { xAmzTargetAddTagsSchema, type XAmzTargetAddTags } from "../models/xamz-target-add-tags.js";
import { xAmzTargetRemoveTagsSchema, type XAmzTargetRemoveTags } from "../models/xamz-target-remove-tags.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Tags.AddTags2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addTags2(
    request: Tags.AddTags2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.AddTags2Error> {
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
        errorFactory: Tags.AddTags2Error,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags assigned to the resources.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Tags.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceResponseSchema },
        errorFactory: Tags.ListTagsForResourceError,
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
   * @throws {@link Tags.RemoveTags2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeTags2(
    request: Tags.RemoveTags2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.RemoveTags2Error> {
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
        errorFactory: Tags.RemoveTags2Error,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource.
   * Each tag consists of a key and an optional value, both of which you define. Tags enable you to
   * categorize your Amazon Web Services resources by attributes such as purpose, owner, or
   * environment. When you have many resources of the same type, you can quickly identify a specific
   * resource based on the tags you've assigned to it. For example, you can define a set of tags for
   * your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We
   * recommend that you devise a consistent set of tag keys for each resource type. You can then
   * search and filter the resources based on the tags that you add.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Tags.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags from resources.
   *
   * @returns Success
   *
   * @throws {@link Tags.UntagResourceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEmrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Tags.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonEmrEndpointsApi("/tags/{resourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type AddTags2Request = {
    xAmzTarget: XAmzTargetAddTags;
  };

  export class AddTags2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTags2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    /** The ARN of tagged resources. */
    resourceArn: string;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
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

  export type RemoveTags2Request = {
    xAmzTarget: XAmzTargetRemoveTags;
  };

  export class RemoveTags2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTags2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    /** The ARN of resources. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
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

  export type UntagResourceRequest = {
    /** The ARN of resources. */
    resourceArn: string;
    /** The tag keys of the resources. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"emrContainersInternalServerException", EmrContainersInternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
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
}
