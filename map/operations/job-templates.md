<!-- Generated file — do not edit; regenerated with the SDK. -->

# JobTemplates — operations

Accessor: `client.jobTemplates` · Source: `src/resources/job-templates.ts` · 4 operations · Request and error types: namespace `JobTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createJobTemplate

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createJobTemplate(request?: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise<CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError>`
- **Wire**: `POST /jobtemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateJobTemplateResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `JobTemplates.CreateJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.CreateJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `JobtemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobtemplatesRequest` | `jobtemplatesRequestSchema` | `src/models/jobtemplates-request.ts` |
| `CreateJobTemplateResponse` | `createJobTemplateResponseSchema` | `src/models/create-job-template-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteJobTemplate

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise<DeleteJobTemplateResponse, JobTemplates.DeleteJobTemplateError>`
- **Wire**: `DELETE /jobtemplates/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteJobTemplateResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `JobTemplates.DeleteJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.DeleteJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteJobTemplateResponse` | `deleteJobTemplateResponseSchema` | `src/models/delete-job-template-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeJobTemplate

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeJobTemplate(request: JobTemplates.DescribeJobTemplateRequest, options?: RequestOptions): ApiPromise<DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError>`
- **Wire**: `GET /jobtemplates/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeJobTemplateResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `JobTemplates.DescribeJobTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.DescribeJobTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeJobTemplateResponse` | `describeJobTemplateResponseSchema` | `src/models/describe-job-template-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listJobTemplates

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise<ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError>`
- **Wire**: `GET /jobtemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobTemplatesResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `JobTemplates.ListJobTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `JobTemplates.ListJobTemplatesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobTemplatesResponse` | `listJobTemplatesResponseSchema` | `src/models/list-job-templates-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

