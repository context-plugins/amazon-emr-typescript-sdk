<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobruns — operations

Accessor: `client.jobruns` · Source: `src/resources/jobruns.ts` · 8 operations · Request and error types: namespace `Jobruns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelJobRun

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelJobRun(request: Jobruns.CancelJobRunRequest, options?: RequestOptions): ApiPromise<CancelJobRunResponse, Jobruns.CancelJobRunError>`
- **Wire**: `DELETE /virtualclusters/{virtualClusterId}/jobruns/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.CancelJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.CancelJobRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `virtualClusterId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelJobRunResponse` | `cancelJobRunResponseSchema` | `src/models/cancel-job-run-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### cancelJobRunAmazonEmrJobrunsApi

- **Signature**: `cancelJobRunAmazonEmrJobrunsApi(request: Jobruns.CancelJobRunAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise<EmrServerlessCancelJobRunResponse, Jobruns.CancelJobRunAmazonEmrJobrunsApiError>`
- **Wire**: `DELETE /applications/{applicationId}/jobruns/{jobRunId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EmrServerlessCancelJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.CancelJobRunAmazonEmrJobrunsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.CancelJobRunAmazonEmrJobrunsApiRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `jobRunId` | `path` | `string` | yes |
| `shutdownGracePeriodInSeconds` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrServerlessCancelJobRunResponse` | `emrServerlessCancelJobRunResponseSchema` | `src/models/emr-serverless-cancel-job-run-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### describeJobRun

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeJobRun(request: Jobruns.DescribeJobRunRequest, options?: RequestOptions): ApiPromise<DescribeJobRunResponse, Jobruns.DescribeJobRunError>`
- **Wire**: `GET /virtualclusters/{virtualClusterId}/jobruns/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.DescribeJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.DescribeJobRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `virtualClusterId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobRunResponse` | `describeJobRunResponseSchema` | `src/models/describe-job-run-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getJobRun

- **Signature**: `getJobRun(request: Jobruns.GetJobRunRequest, options?: RequestOptions): ApiPromise<GetJobRunResponse, Jobruns.GetJobRunError>`
- **Wire**: `GET /applications/{applicationId}/jobruns/{jobRunId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.GetJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.GetJobRunRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `jobRunId` | `path` | `string` | yes |
| `attempt` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobRunResponse` | `getJobRunResponseSchema` | `src/models/get-job-run-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### listJobRuns

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listJobRuns(request: Jobruns.ListJobRunsRequest, options?: RequestOptions): ApiPromise<ListJobRunsResponse, Jobruns.ListJobRunsError>`
- **Wire**: `GET /virtualclusters/{virtualClusterId}/jobruns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobRunsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.ListJobRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.ListJobRunsRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `virtualClusterId` | `path` | `string` | yes |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `name` | `query` | `string` | no |
| `states` | `query` | `StateListJobRuns[]` | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StateListJobRuns` | `stateListJobRunsSchema` | `src/models/state-list-job-runs.ts` |
| `ListJobRunsResponse` | `listJobRunsResponseSchema` | `src/models/list-job-runs-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listJobRunsAmazonEmrJobrunsApi

- **Signature**: `listJobRunsAmazonEmrJobrunsApi(request: Jobruns.ListJobRunsAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise<EmrServerlessListJobRunsResponse, Jobruns.ListJobRunsAmazonEmrJobrunsApiError>`
- **Wire**: `GET /applications/{applicationId}/jobruns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EmrServerlessListJobRunsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.ListJobRunsAmazonEmrJobrunsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.ListJobRunsAmazonEmrJobrunsApiRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `createdAtAfter` | `query` | `Date` (date-time) | no |
| `createdAtBefore` | `query` | `Date` (date-time) | no |
| `states` | `query` | `string[]` | no |
| `mode` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrServerlessListJobRunsResponse` | `emrServerlessListJobRunsResponseSchema` | `src/models/emr-serverless-list-job-runs-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### startJobRun

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startJobRun(request: Jobruns.StartJobRunRequest, options?: RequestOptions): ApiPromise<StartJobRunResponse, Jobruns.StartJobRunError>`
- **Wire**: `POST /virtualclusters/{virtualClusterId}/jobruns`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.StartJobRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.StartJobRunRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `virtualClusterId` | `path` | `string` | yes |
| `body` | `body` | `VirtualclustersJobrunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VirtualclustersJobrunsRequest` | `virtualclustersJobrunsRequestSchema` | `src/models/virtualclusters-jobruns-request.ts` |
| `StartJobRunResponse` | `startJobRunResponseSchema` | `src/models/start-job-run-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### startJobRunAmazonEmrJobrunsApi

- **Signature**: `startJobRunAmazonEmrJobrunsApi(request: Jobruns.StartJobRunAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise<EmrServerlessStartJobRunResponse, Jobruns.StartJobRunAmazonEmrJobrunsApiError>`
- **Wire**: `POST /applications/{applicationId}/jobruns`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EmrServerlessStartJobRunResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Jobruns.StartJobRunAmazonEmrJobrunsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobruns.StartJobRunAmazonEmrJobrunsApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsJobrunsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsJobrunsRequest` | `applicationsJobrunsRequestSchema` | `src/models/applications-jobruns-request.ts` |
| `EmrServerlessStartJobRunResponse` | `emrServerlessStartJobRunResponseSchema` | `src/models/emr-serverless-start-job-run-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

