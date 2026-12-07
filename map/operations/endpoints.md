<!-- Generated file — do not edit; regenerated with the SDK. -->

# Endpoints — operations

Accessor: `client.endpoints` · Source: `src/resources/endpoints.ts` · 5 operations · Request and error types: namespace `Endpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createManagedEndpoint

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createManagedEndpoint(request: Endpoints.CreateManagedEndpointRequest, options?: RequestOptions): ApiPromise<CreateManagedEndpointResponse, Endpoints.CreateManagedEndpointError>`
- **Wire**: `POST /virtualclusters/{virtualClusterId}/endpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateManagedEndpointResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Endpoints.CreateManagedEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.CreateManagedEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `virtualClusterId` | `path` | `string` | yes |
| `body` | `body` | `VirtualclustersEndpointsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VirtualclustersEndpointsRequest` | `virtualclustersEndpointsRequestSchema` | `src/models/virtualclusters-endpoints-request.ts` |
| `CreateManagedEndpointResponse` | `createManagedEndpointResponseSchema` | `src/models/create-managed-endpoint-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteManagedEndpoint

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteManagedEndpoint(request: Endpoints.DeleteManagedEndpointRequest, options?: RequestOptions): ApiPromise<DeleteManagedEndpointResponse, Endpoints.DeleteManagedEndpointError>`
- **Wire**: `DELETE /virtualclusters/{virtualClusterId}/endpoints/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteManagedEndpointResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Endpoints.DeleteManagedEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.DeleteManagedEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `virtualClusterId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteManagedEndpointResponse` | `deleteManagedEndpointResponseSchema` | `src/models/delete-managed-endpoint-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeManagedEndpoint

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeManagedEndpoint(request: Endpoints.DescribeManagedEndpointRequest, options?: RequestOptions): ApiPromise<DescribeManagedEndpointResponse, Endpoints.DescribeManagedEndpointError>`
- **Wire**: `GET /virtualclusters/{virtualClusterId}/endpoints/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeManagedEndpointResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Endpoints.DescribeManagedEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.DescribeManagedEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `virtualClusterId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeManagedEndpointResponse` | `describeManagedEndpointResponseSchema` | `src/models/describe-managed-endpoint-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getSessionEndpoint

- **Signature**: `getSessionEndpoint(request: Endpoints.GetSessionEndpointRequest, options?: RequestOptions): ApiPromise<GetSessionEndpointResponse, Endpoints.GetSessionEndpointError>`
- **Wire**: `GET /applications/{applicationId}/sessions/{sessionId}/endpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionEndpointResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Endpoints.GetSessionEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.GetSessionEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSessionEndpointResponse` | `getSessionEndpointResponseSchema` | `src/models/get-session-endpoint-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### listManagedEndpoints

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listManagedEndpoints(request: Endpoints.ListManagedEndpointsRequest, options?: RequestOptions): ApiPromise<ListManagedEndpointsResponse, Endpoints.ListManagedEndpointsError>`
- **Wire**: `GET /virtualclusters/{virtualClusterId}/endpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListManagedEndpointsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Endpoints.ListManagedEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.ListManagedEndpointsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `virtualClusterId` | `path` | `string` | yes |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `types` | `query` | `string[]` | no |
| `states` | `query` | `StateListManagedEndpoints[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StateListManagedEndpoints` | `stateListManagedEndpointsSchema` | `src/models/state-list-managed-endpoints.ts` |
| `ListManagedEndpointsResponse` | `listManagedEndpointsResponseSchema` | `src/models/list-managed-endpoints-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

