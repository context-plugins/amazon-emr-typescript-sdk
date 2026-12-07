<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotebookExecutionApi — operations

Accessor: `client.notebookExecutionApi` · Source: `src/resources/notebook-execution-api.ts` · 4 operations · Request and error types: namespace `NotebookExecutionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeNotebookExecution

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeNotebookExecution(request: NotebookExecutionApi.DescribeNotebookExecutionRequest, options?: RequestOptions): ApiPromise<undefined, NotebookExecutionApi.DescribeNotebookExecutionError>`
- **Wire**: `POST /#DescribeNotebookExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `NotebookExecutionApi.DescribeNotebookExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookExecutionApi.DescribeNotebookExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrNotebookExecutionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrNotebookExecutionApi` | `xAmzTargetAmazonEmrNotebookExecutionApiSchema` | `src/models/xamz-target-amazon-emr-notebook-execution-api.ts` |

### listNotebookExecutions

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listNotebookExecutions(request: NotebookExecutionApi.ListNotebookExecutionsRequest, options?: RequestOptions): ApiPromise<undefined, NotebookExecutionApi.ListNotebookExecutionsError>`
- **Wire**: `POST /#ListNotebookExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `NotebookExecutionApi.ListNotebookExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookExecutionApi.ListNotebookExecutionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListNotebookExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListNotebookExecutions` | `xAmzTargetListNotebookExecutionsSchema` | `src/models/xamz-target-list-notebook-executions.ts` |

### startNotebookExecution

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startNotebookExecution(request: NotebookExecutionApi.StartNotebookExecutionRequest, options?: RequestOptions): ApiPromise<undefined, NotebookExecutionApi.StartNotebookExecutionError>`
- **Wire**: `POST /#StartNotebookExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `NotebookExecutionApi.StartNotebookExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookExecutionApi.StartNotebookExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartNotebookExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartNotebookExecution` | `xAmzTargetStartNotebookExecutionSchema` | `src/models/xamz-target-start-notebook-execution.ts` |

### stopNotebookExecution

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopNotebookExecution(request: NotebookExecutionApi.StopNotebookExecutionRequest, options?: RequestOptions): ApiPromise<undefined, NotebookExecutionApi.StopNotebookExecutionError>`
- **Wire**: `POST /#StopNotebookExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `NotebookExecutionApi.StopNotebookExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotebookExecutionApi.StopNotebookExecutionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopNotebookExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopNotebookExecution` | `xAmzTargetStopNotebookExecutionSchema` | `src/models/xamz-target-stop-notebook-execution.ts` |

