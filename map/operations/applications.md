<!-- Generated file — do not edit; regenerated with the SDK. -->

# Applications — operations

Accessor: `client.applications` · Source: `src/resources/applications.ts` · 5 operations · Request and error types: namespace `Applications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createApplication

- **Signature**: `createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError>`
- **Wire**: `POST /applications`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateApplicationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Applications.CreateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.CreateApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApplicationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequest` | `applicationsRequestSchema` | `src/models/applications-request.ts` |
| `CreateApplicationResponse` | `createApplicationResponseSchema` | `src/models/create-application-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### deleteApplication

- **Signature**: `deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError>`
- **Wire**: `DELETE /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Applications.DeleteApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.DeleteApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### getApplication

- **Signature**: `getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise<GetApplicationResponse, Applications.GetApplicationError>`
- **Wire**: `GET /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetApplicationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Applications.GetApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.GetApplicationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetApplicationResponse` | `getApplicationResponseSchema` | `src/models/get-application-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### listApplications

- **Signature**: `listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError>`
- **Wire**: `GET /applications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Applications.ListApplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.ListApplicationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `states` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationsResponse` | `listApplicationsResponseSchema` | `src/models/list-applications-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### updateApplication

- **Signature**: `updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise<UpdateApplicationResponse, Applications.UpdateApplicationError>`
- **Wire**: `PATCH /applications/{applicationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateApplicationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `Applications.UpdateApplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Applications.UpdateApplicationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsRequestUpdateApplication` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsRequestUpdateApplication` | `applicationsRequestUpdateApplicationSchema` | `src/models/applications-request-update-application.ts` |
| `UpdateApplicationResponse` | `updateApplicationResponseSchema` | `src/models/update-application-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

