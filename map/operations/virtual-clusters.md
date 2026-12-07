<!-- Generated file — do not edit; regenerated with the SDK. -->

# VirtualClusters — operations

Accessor: `client.virtualClusters` · Source: `src/resources/virtual-clusters.ts` · 5 operations · Request and error types: namespace `VirtualClusters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVirtualCluster

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createVirtualCluster(request?: VirtualClusters.CreateVirtualClusterRequest, options?: RequestOptions): ApiPromise<CreateVirtualClusterResponse, VirtualClusters.CreateVirtualClusterError>`
- **Wire**: `POST /virtualclusters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateVirtualClusterResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `VirtualClusters.CreateVirtualClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"eksRequestThrottledException"` [429] `EksRequestThrottledException` · `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualClusters.CreateVirtualClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VirtualclustersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VirtualclustersRequest` | `virtualclustersRequestSchema` | `src/models/virtualclusters-request.ts` |
| `CreateVirtualClusterResponse` | `createVirtualClusterResponseSchema` | `src/models/create-virtual-cluster-response.ts` |
| `EksRequestThrottledException` | `eksRequestThrottledExceptionSchema` | `src/models/eks-request-throttled-exception.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteVirtualCluster

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteVirtualCluster(request: VirtualClusters.DeleteVirtualClusterRequest, options?: RequestOptions): ApiPromise<DeleteVirtualClusterResponse, VirtualClusters.DeleteVirtualClusterError>`
- **Wire**: `DELETE /virtualclusters/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteVirtualClusterResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `VirtualClusters.DeleteVirtualClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualClusters.DeleteVirtualClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteVirtualClusterResponse` | `deleteVirtualClusterResponseSchema` | `src/models/delete-virtual-cluster-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeVirtualCluster

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeVirtualCluster(request: VirtualClusters.DescribeVirtualClusterRequest, options?: RequestOptions): ApiPromise<DescribeVirtualClusterResponse, VirtualClusters.DescribeVirtualClusterError>`
- **Wire**: `GET /virtualclusters/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeVirtualClusterResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `VirtualClusters.DescribeVirtualClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualClusters.DescribeVirtualClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeVirtualClusterResponse` | `describeVirtualClusterResponseSchema` | `src/models/describe-virtual-cluster-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listVirtualClusters

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listVirtualClusters(request?: VirtualClusters.ListVirtualClustersRequest, options?: RequestOptions): ApiPromise<ListVirtualClustersResponse, VirtualClusters.ListVirtualClustersError>`
- **Wire**: `GET /virtualclusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListVirtualClustersResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `VirtualClusters.ListVirtualClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualClusters.ListVirtualClustersRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `containerProviderId` | `query` | `string` | no |
| `containerProviderType` | `query` | `ContainerProviderType` | no |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `states` | `query` | `StateListVirtualClusters[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `eksAccessEntryIntegrated` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ContainerProviderType` | `containerProviderTypeSchema` | `src/models/container-provider-type.ts` |
| `StateListVirtualClusters` | `stateListVirtualClustersSchema` | `src/models/state-list-virtual-clusters.ts` |
| `ListVirtualClustersResponse` | `listVirtualClustersResponseSchema` | `src/models/list-virtual-clusters-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateVirtualCluster

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateVirtualCluster(request: VirtualClusters.UpdateVirtualClusterRequest, options?: RequestOptions): ApiPromise<UpdateVirtualClusterResponse, VirtualClusters.UpdateVirtualClusterError>`
- **Wire**: `PATCH /virtualclusters/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateVirtualClusterResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `VirtualClusters.UpdateVirtualClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VirtualClusters.UpdateVirtualClusterRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `VirtualclustersRequestUpdateVirtualCluster` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VirtualclustersRequestUpdateVirtualCluster` | `virtualclustersRequestUpdateVirtualClusterSchema` | `src/models/virtualclusters-request-update-virtual-cluster.ts` |
| `UpdateVirtualClusterResponse` | `updateVirtualClusterResponseSchema` | `src/models/update-virtual-cluster-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

