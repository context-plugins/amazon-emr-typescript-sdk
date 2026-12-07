<!-- Generated file — do not edit; regenerated with the SDK. -->

# SessionApi — operations

Accessor: `client.sessionApi` · Source: `src/resources/session-api.ts` · 7 operations · Request and error types: namespace `SessionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSession

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSession(request: SessionApi.GetSessionRequest, options?: RequestOptions): ApiPromise<undefined, SessionApi.GetSessionError>`
- **Wire**: `POST /#GetSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.GetSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.GetSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrSessionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrSessionApi` | `xAmzTargetAmazonEmrSessionApiSchema` | `src/models/xamz-target-amazon-emr-session-api.ts` |

### getSessionAmazonEmrSessionApi

- **Signature**: `getSessionAmazonEmrSessionApi(request: SessionApi.GetSessionAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise<GetSessionResponse, SessionApi.GetSessionAmazonEmrSessionApiError>`
- **Wire**: `GET /applications/{applicationId}/sessions/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSessionResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.GetSessionAmazonEmrSessionApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.GetSessionAmazonEmrSessionApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSessionResponse` | `getSessionResponseSchema` | `src/models/get-session-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### listSessions

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSessions(request: SessionApi.ListSessionsRequest, options?: RequestOptions): ApiPromise<undefined, SessionApi.ListSessionsError>`
- **Wire**: `POST /#ListSessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.ListSessionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.ListSessionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSessions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSessions` | `xAmzTargetListSessionsSchema` | `src/models/xamz-target-list-sessions.ts` |

### listSessionsAmazonEmrSessionApi

- **Signature**: `listSessionsAmazonEmrSessionApi(request: SessionApi.ListSessionsAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise<ListSessionsResponse, SessionApi.ListSessionsAmazonEmrSessionApiError>`
- **Wire**: `GET /applications/{applicationId}/sessions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSessionsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.ListSessionsAmazonEmrSessionApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.ListSessionsAmazonEmrSessionApiRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `states` | `query` | `string[]` | no |
| `createdAtAfter` | `query` | `Date` (date-time) | no |
| `createdAtBefore` | `query` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSessionsResponse` | `listSessionsResponseSchema` | `src/models/list-sessions-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### startSession

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startSession(request: SessionApi.StartSessionRequest, options?: RequestOptions): ApiPromise<undefined, SessionApi.StartSessionError>`
- **Wire**: `POST /#StartSession`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.StartSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.StartSessionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSession` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSession` | `xAmzTargetStartSessionSchema` | `src/models/xamz-target-start-session.ts` |

### startSessionAmazonEmrSessionApi

- **Signature**: `startSessionAmazonEmrSessionApi(request: SessionApi.StartSessionAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise<StartSessionResponse, SessionApi.StartSessionAmazonEmrSessionApiError>`
- **Wire**: `POST /applications/{applicationId}/sessions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartSessionResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.StartSessionAmazonEmrSessionApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.StartSessionAmazonEmrSessionApiRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `body` | `body` | `ApplicationsSessionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApplicationsSessionsRequest` | `applicationsSessionsRequestSchema` | `src/models/applications-sessions-request.ts` |
| `StartSessionResponse` | `startSessionResponseSchema` | `src/models/start-session-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

### terminateSession2

- **Signature**: `terminateSession2(request: SessionApi.TerminateSession2Request, options?: RequestOptions): ApiPromise<TerminateSessionResponse, SessionApi.TerminateSession2Error>`
- **Wire**: `DELETE /applications/{applicationId}/sessions/{sessionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TerminateSessionResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SessionApi.TerminateSession2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrServerlessInternalServerException"` [500] `EmrServerlessInternalServerException` · `"emrServerlessResourceNotFoundException"` [404] `EmrServerlessResourceNotFoundException` · `"emrServerlessValidationException"` [400] `EmrServerlessValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionApi.TerminateSession2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `applicationId` | `path` | `string` | yes |
| `sessionId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TerminateSessionResponse` | `terminateSessionResponseSchema` | `src/models/terminate-session-response.ts` |
| `EmrServerlessInternalServerException` | `emrServerlessInternalServerExceptionSchema` | `src/models/emr-serverless-internal-server-exception.ts` |
| `EmrServerlessResourceNotFoundException` | `emrServerlessResourceNotFoundExceptionSchema` | `src/models/emr-serverless-resource-not-found-exception.ts` |
| `EmrServerlessValidationException` | `emrServerlessValidationExceptionSchema` | `src/models/emr-serverless-validation-exception.ts` |

