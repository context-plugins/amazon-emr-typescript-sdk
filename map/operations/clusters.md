<!-- Generated file — do not edit; regenerated with the SDK. -->

# Clusters — operations

Accessor: `client.clusters` · Source: `src/resources/clusters.ts` · 4 operations · Request and error types: namespace `Clusters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeCluster

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCluster(request: Clusters.DescribeClusterRequest, options?: RequestOptions): ApiPromise<undefined, Clusters.DescribeClusterError>`
- **Wire**: `POST /#DescribeCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Clusters.DescribeClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clusters.DescribeClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrClustersApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrClustersApi` | `xAmzTargetAmazonEmrClustersApiSchema` | `src/models/xamz-target-amazon-emr-clusters-api.ts` |

### listClusters

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listClusters(request: Clusters.ListClustersRequest, options?: RequestOptions): ApiPromise<undefined, Clusters.ListClustersError>`
- **Wire**: `POST /#ListClusters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Clusters.ListClustersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clusters.ListClustersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListClusters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListClusters` | `xAmzTargetListClustersSchema` | `src/models/xamz-target-list-clusters.ts` |

### modifyCluster

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyCluster(request: Clusters.ModifyClusterRequest, options?: RequestOptions): ApiPromise<undefined, Clusters.ModifyClusterError>`
- **Wire**: `POST /#ModifyCluster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Clusters.ModifyClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clusters.ModifyClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyCluster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyCluster` | `xAmzTargetModifyClusterSchema` | `src/models/xamz-target-modify-cluster.ts` |

### runJobFlow

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `runJobFlow(request: Clusters.RunJobFlowRequest, options?: RequestOptions): ApiPromise<undefined, Clusters.RunJobFlowError>`
- **Wire**: `POST /#RunJobFlow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Clusters.RunJobFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Clusters.RunJobFlowRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRunJobFlow` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRunJobFlow` | `xAmzTargetRunJobFlowSchema` | `src/models/xamz-target-run-job-flow.ts` |

