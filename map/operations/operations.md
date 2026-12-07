<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 33 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addJobFlowSteps

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addJobFlowSteps(request: Operations.AddJobFlowStepsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.AddJobFlowStepsError>`
- **Wire**: `POST /#AddJobFlowSteps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.AddJobFlowStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddJobFlowStepsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddJobFlowSteps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddJobFlowSteps` | `xAmzTargetAddJobFlowStepsSchema` | `src/models/xamz-target-add-job-flow-steps.ts` |

### addTags

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addTags(request: Operations.AddTagsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.AddTagsError>`
- **Wire**: `POST /#AddTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.AddTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddTags` | `xAmzTargetAddTagsSchema` | `src/models/xamz-target-add-tags.ts` |

### createPersistentAppUi

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPersistentAppUi(request: Operations.CreatePersistentAppUiRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreatePersistentAppUiError>`
- **Wire**: `POST /#CreatePersistentAppUI`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.CreatePersistentAppUiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePersistentAppUiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePersistentAppUi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePersistentAppUi` | `xAmzTargetCreatePersistentAppUiSchema` | `src/models/xamz-target-create-persistent-app-ui.ts` |

### describeJobFlows

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeJobFlows(request: Operations.DescribeJobFlowsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeJobFlowsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /#DescribeJobFlows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.DescribeJobFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeJobFlowsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeJobFlows` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeJobFlows` | `xAmzTargetDescribeJobFlowsSchema` | `src/models/xamz-target-describe-job-flows.ts` |

### describePersistentAppUi

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describePersistentAppUi(request: Operations.DescribePersistentAppUiRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribePersistentAppUiError>`
- **Wire**: `POST /#DescribePersistentAppUI`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.DescribePersistentAppUiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribePersistentAppUiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePersistentAppUi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePersistentAppUi` | `xAmzTargetDescribePersistentAppUiSchema` | `src/models/xamz-target-describe-persistent-app-ui.ts` |

### describeReleaseLabel

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReleaseLabel(request: Operations.DescribeReleaseLabelRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeReleaseLabelError>`
- **Wire**: `POST /#DescribeReleaseLabel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.DescribeReleaseLabelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeReleaseLabelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReleaseLabel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReleaseLabel` | `xAmzTargetDescribeReleaseLabelSchema` | `src/models/xamz-target-describe-release-label.ts` |

### getBlockPublicAccessConfiguration

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBlockPublicAccessConfiguration(request: Operations.GetBlockPublicAccessConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetBlockPublicAccessConfigurationError>`
- **Wire**: `POST /#GetBlockPublicAccessConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetBlockPublicAccessConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBlockPublicAccessConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBlockPublicAccessConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBlockPublicAccessConfiguration` | `xAmzTargetGetBlockPublicAccessConfigurationSchema` | `src/models/xamz-target-get-block-public-access-configuration.ts` |

### getClusterSessionCredentials

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getClusterSessionCredentials(request: Operations.GetClusterSessionCredentialsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetClusterSessionCredentialsError>`
- **Wire**: `POST /#GetClusterSessionCredentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetClusterSessionCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetClusterSessionCredentialsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetClusterSessionCredentials` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetClusterSessionCredentials` | `xAmzTargetGetClusterSessionCredentialsSchema` | `src/models/xamz-target-get-cluster-session-credentials.ts` |

### getDashboardForJobRun

- **Signature**: `getDashboardForJobRun(request: Operations.GetDashboardForJobRunRequest, options?: RequestOptions): ApiPromise<GetDashboardForJobRunResponse, Operations.GetDashboardForJobRunError>`
- **Wire**: `GET /applications/{applicationId}/jobruns/{jobRunId}/dashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDashboardForJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetDashboardForJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDashboardForJobRunRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `jobRunId` | `path` | `string` | yes |
| `attempt` | `query` | `number` | no |
| `accessSystemProfileLogs` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDashboardForJobRunResponse` | `getDashboardForJobRunResponseSchema` | `src/models/get-dashboard-for-job-run-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### getManagedEndpointSessionCredentials

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getManagedEndpointSessionCredentials(request: Operations.GetManagedEndpointSessionCredentialsRequest, options?: RequestOptions): ApiPromise<GetManagedEndpointSessionCredentialsResponse, Operations.GetManagedEndpointSessionCredentialsError>`
- **Wire**: `POST /virtualclusters/{virtualClusterIdentifier}/endpoints/{endpointIdentifier}/credentials`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetManagedEndpointSessionCredentialsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetManagedEndpointSessionCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"requestThrottledException"` [400] `RequestThrottledException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetManagedEndpointSessionCredentialsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointIdentifier` | `path` | `string` | yes |
| `virtualClusterIdentifier` | `path` | `string` | yes |
| `body` | `body` | `VirtualclustersEndpointsCredentialsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VirtualclustersEndpointsCredentialsRequest` | `virtualclustersEndpointsCredentialsRequestSchema` | `src/models/virtualclusters-endpoints-credentials-request.ts` |
| `GetManagedEndpointSessionCredentialsResponse` | `getManagedEndpointSessionCredentialsResponseSchema` | `src/models/get-managed-endpoint-session-credentials-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `RequestThrottledException` | `requestThrottledExceptionSchema` | `src/models/request-throttled-exception.ts` |

### getOnClusterAppUiPresignedUrl

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOnClusterAppUiPresignedUrl(request: Operations.GetOnClusterAppUiPresignedUrlRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetOnClusterAppUiPresignedUrlError>`
- **Wire**: `POST /#GetOnClusterAppUIPresignedURL`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetOnClusterAppUiPresignedUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOnClusterAppUiPresignedUrlRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrOperationsApi` | `xAmzTargetAmazonEmrOperationsApiSchema` | `src/models/xamz-target-amazon-emr-operations-api.ts` |

### getPersistentAppUiPresignedUrl

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPersistentAppUiPresignedUrl(request: Operations.GetPersistentAppUiPresignedUrlRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPersistentAppUiPresignedUrlError>`
- **Wire**: `POST /#GetPersistentAppUIPresignedURL`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetPersistentAppUiPresignedUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPersistentAppUiPresignedUrlRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPersistentAppUiPresignedUrl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPersistentAppUiPresignedUrl` | `xAmzTargetGetPersistentAppUiPresignedUrlSchema` | `src/models/xamz-target-get-persistent-app-ui-presigned-url.ts` |

### getResourceDashboard

- **Signature**: `getResourceDashboard(request: Operations.GetResourceDashboardRequest, options?: RequestOptions): ApiPromise<GetResourceDashboardResponse, Operations.GetResourceDashboardError>`
- **Wire**: `GET /applications/{applicationId}/dashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetResourceDashboardResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetResourceDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourceDashboardRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `resourceId` | `query` | `string` | yes |
| `resourceType` | `query` | `string` | yes |
| `accessSystemProfileLogs` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetResourceDashboardResponse` | `getResourceDashboardResponseSchema` | `src/models/get-resource-dashboard-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### getSessionEndpoint2

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSessionEndpoint2(request: Operations.GetSessionEndpoint2Request, options?: RequestOptions): ApiPromise<undefined, Operations.GetSessionEndpoint2Error>`
- **Wire**: `POST /#GetSessionEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetSessionEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionEndpoint2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSessionEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSessionEndpoint` | `xAmzTargetGetSessionEndpointSchema` | `src/models/xamz-target-get-session-endpoint.ts` |

### getSessionEndpointAmazonEmrOperationsApi

- **Signature**: `getSessionEndpointAmazonEmrOperationsApi(request: Operations.GetSessionEndpointAmazonEmrOperationsApiRequest, options?: RequestOptions): ApiPromise<GetSessionEndpointResponse, Operations.GetSessionEndpointAmazonEmrOperationsApiError>`
- **Wire**: `GET /applications/{applicationId}/sessions/{sessionId}/endpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionEndpointResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.GetSessionEndpointAmazonEmrOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSessionEndpointAmazonEmrOperationsApiRequest` (2):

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

### listBootstrapActions

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBootstrapActions(request: Operations.ListBootstrapActionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListBootstrapActionsError>`
- **Wire**: `POST /#ListBootstrapActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.ListBootstrapActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBootstrapActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBootstrapActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBootstrapActions` | `xAmzTargetListBootstrapActionsSchema` | `src/models/xamz-target-list-bootstrap-actions.ts` |

### listInstances

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstances(request: Operations.ListInstancesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListInstancesError>`
- **Wire**: `POST /#ListInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.ListInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstances` | `xAmzTargetListInstancesSchema` | `src/models/xamz-target-list-instances.ts` |

### listJobRunAttempts

- **Signature**: `listJobRunAttempts(request: Operations.ListJobRunAttemptsRequest, options?: RequestOptions): ApiPromise<ListJobRunAttemptsResponse, Operations.ListJobRunAttemptsError>`
- **Wire**: `GET /applications/{applicationId}/jobruns/{jobRunId}/attempts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobRunAttemptsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.ListJobRunAttemptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListJobRunAttemptsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `jobRunId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobRunAttemptsResponse` | `listJobRunAttemptsResponseSchema` | `src/models/list-job-run-attempts-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### listReleaseLabels

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listReleaseLabels(request: Operations.ListReleaseLabelsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListReleaseLabelsError>`
- **Wire**: `POST /#ListReleaseLabels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.ListReleaseLabelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListReleaseLabelsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListReleaseLabels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListReleaseLabels` | `xAmzTargetListReleaseLabelsSchema` | `src/models/xamz-target-list-release-labels.ts` |

### listSupportedInstanceTypes

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSupportedInstanceTypes(request: Operations.ListSupportedInstanceTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListSupportedInstanceTypesError>`
- **Wire**: `POST /#ListSupportedInstanceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.ListSupportedInstanceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSupportedInstanceTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSupportedInstanceTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSupportedInstanceTypes` | `xAmzTargetListSupportedInstanceTypesSchema` | `src/models/xamz-target-list-supported-instance-types.ts` |

### putAutoScalingPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAutoScalingPolicy(request: Operations.PutAutoScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#PutAutoScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PutAutoScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAutoScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAutoScalingPolicy` | `xAmzTargetPutAutoScalingPolicySchema` | `src/models/xamz-target-put-auto-scaling-policy.ts` |

### putBlockPublicAccessConfiguration

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putBlockPublicAccessConfiguration(request: Operations.PutBlockPublicAccessConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PutBlockPublicAccessConfigurationError>`
- **Wire**: `POST /#PutBlockPublicAccessConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.PutBlockPublicAccessConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutBlockPublicAccessConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutBlockPublicAccessConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutBlockPublicAccessConfiguration` | `xAmzTargetPutBlockPublicAccessConfigurationSchema` | `src/models/xamz-target-put-block-public-access-configuration.ts` |

### removeAutoScalingPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeAutoScalingPolicy(request: Operations.RemoveAutoScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#RemoveAutoScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.RemoveAutoScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveAutoScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveAutoScalingPolicy` | `xAmzTargetRemoveAutoScalingPolicySchema` | `src/models/xamz-target-remove-auto-scaling-policy.ts` |

### removeTags

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeTags(request: Operations.RemoveTagsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveTagsError>`
- **Wire**: `POST /#RemoveTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.RemoveTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTags` | `xAmzTargetRemoveTagsSchema` | `src/models/xamz-target-remove-tags.ts` |

### runJobFlow2

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `runJobFlow2(request: Operations.RunJobFlow2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RunJobFlow2Error>`
- **Wire**: `POST /#RunJobFlow`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.RunJobFlow2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RunJobFlow2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRunJobFlow` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRunJobFlow` | `xAmzTargetRunJobFlowSchema` | `src/models/xamz-target-run-job-flow.ts` |

### setKeepJobFlowAliveWhenNoSteps

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setKeepJobFlowAliveWhenNoSteps(request: Operations.SetKeepJobFlowAliveWhenNoStepsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetKeepJobFlowAliveWhenNoStepsError>`
- **Wire**: `POST /#SetKeepJobFlowAliveWhenNoSteps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.SetKeepJobFlowAliveWhenNoStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetKeepJobFlowAliveWhenNoStepsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetKeepJobFlowAliveWhenNoSteps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetKeepJobFlowAliveWhenNoSteps` | `xAmzTargetSetKeepJobFlowAliveWhenNoStepsSchema` | `src/models/xamz-target-set-keep-job-flow-alive-when-no-steps.ts` |

### setTerminationProtection

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setTerminationProtection(request: Operations.SetTerminationProtectionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetTerminationProtectionError>`
- **Wire**: `POST /#SetTerminationProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.SetTerminationProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetTerminationProtectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetTerminationProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetTerminationProtection` | `xAmzTargetSetTerminationProtectionSchema` | `src/models/xamz-target-set-termination-protection.ts` |

### setUnhealthyNodeReplacement

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setUnhealthyNodeReplacement(request: Operations.SetUnhealthyNodeReplacementRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetUnhealthyNodeReplacementError>`
- **Wire**: `POST /#SetUnhealthyNodeReplacement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.SetUnhealthyNodeReplacementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetUnhealthyNodeReplacementRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetUnhealthyNodeReplacement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetUnhealthyNodeReplacement` | `xAmzTargetSetUnhealthyNodeReplacementSchema` | `src/models/xamz-target-set-unhealthy-node-replacement.ts` |

### setVisibleToAllUsers

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `setVisibleToAllUsers(request: Operations.SetVisibleToAllUsersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetVisibleToAllUsersError>`
- **Wire**: `POST /#SetVisibleToAllUsers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.SetVisibleToAllUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetVisibleToAllUsersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetVisibleToAllUsers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetVisibleToAllUsers` | `xAmzTargetSetVisibleToAllUsersSchema` | `src/models/xamz-target-set-visible-to-all-users.ts` |

### startApplication

- **Signature**: `startApplication(request: Operations.StartApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StartApplicationError>`
- **Wire**: `POST /applications/{applicationId}/start`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.StartApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### stopApplication

- **Signature**: `stopApplication(request: Operations.StopApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.StopApplicationError>`
- **Wire**: `POST /applications/{applicationId}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.StopApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### terminateJobFlows

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `terminateJobFlows(request: Operations.TerminateJobFlowsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TerminateJobFlowsError>`
- **Wire**: `POST /#TerminateJobFlows`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.TerminateJobFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TerminateJobFlowsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTerminateJobFlows` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTerminateJobFlows` | `xAmzTargetTerminateJobFlowsSchema` | `src/models/xamz-target-terminate-job-flows.ts` |

### terminateSession

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `terminateSession(request: Operations.TerminateSessionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TerminateSessionError>`
- **Wire**: `POST /#TerminateSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Operations.TerminateSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TerminateSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTerminateSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTerminateSession` | `xAmzTargetTerminateSessionSchema` | `src/models/xamz-target-terminate-session.ts` |

