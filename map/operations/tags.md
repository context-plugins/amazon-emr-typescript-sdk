<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 5 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTags2

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addTags2(request: Tags.AddTags2Request, options?: RequestOptions): ApiPromise<undefined, Tags.AddTags2Error>`
- **Wire**: `POST /#AddTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Tags.AddTags2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.AddTags2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddTags` | `xAmzTargetAddTagsSchema` | `src/models/xamz-target-add-tags.ts` |

### listTagsForResource

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, Tags.ListTagsForResourceError>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### removeTags2

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeTags2(request: Tags.RemoveTags2Request, options?: RequestOptions): ApiPromise<undefined, Tags.RemoveTags2Error>`
- **Wire**: `POST /#RemoveTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Tags.RemoveTags2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.RemoveTags2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTags` | `xAmzTargetRemoveTagsSchema` | `src/models/xamz-target-remove-tags.ts` |

### tagResource

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.TagResourceError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Tags.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### untagResource

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.UntagResourceError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Tags.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

