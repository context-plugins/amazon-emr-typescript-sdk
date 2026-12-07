<!-- Generated file — do not edit; regenerated with the SDK. -->

# StudioApi — operations

Accessor: `client.studioApi` · Source: `src/resources/studio-api.ts` · 5 operations · Request and error types: namespace `StudioApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStudio

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStudio(request: StudioApi.CreateStudioRequest, options?: RequestOptions): ApiPromise<undefined, StudioApi.CreateStudioError>`
- **Wire**: `POST /#CreateStudio`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioApi.CreateStudioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioApi.CreateStudioRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrStudioApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrStudioApi` | `xAmzTargetAmazonEmrStudioApiSchema` | `src/models/xamz-target-amazon-emr-studio-api.ts` |

### deleteStudio

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteStudio(request: StudioApi.DeleteStudioRequest, options?: RequestOptions): ApiPromise<undefined, StudioApi.DeleteStudioError>`
- **Wire**: `POST /#DeleteStudio`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioApi.DeleteStudioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioApi.DeleteStudioRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteStudio` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteStudio` | `xAmzTargetDeleteStudioSchema` | `src/models/xamz-target-delete-studio.ts` |

### describeStudio

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeStudio(request: StudioApi.DescribeStudioRequest, options?: RequestOptions): ApiPromise<undefined, StudioApi.DescribeStudioError>`
- **Wire**: `POST /#DescribeStudio`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioApi.DescribeStudioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioApi.DescribeStudioRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeStudio` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeStudio` | `xAmzTargetDescribeStudioSchema` | `src/models/xamz-target-describe-studio.ts` |

### listStudios

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStudios(request: StudioApi.ListStudiosRequest, options?: RequestOptions): ApiPromise<undefined, StudioApi.ListStudiosError>`
- **Wire**: `POST /#ListStudios`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioApi.ListStudiosError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioApi.ListStudiosRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListStudios` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListStudios` | `xAmzTargetListStudiosSchema` | `src/models/xamz-target-list-studios.ts` |

### updateStudio

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateStudio(request: StudioApi.UpdateStudioRequest, options?: RequestOptions): ApiPromise<undefined, StudioApi.UpdateStudioError>`
- **Wire**: `POST /#UpdateStudio`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioApi.UpdateStudioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioApi.UpdateStudioRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateStudio` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateStudio` | `xAmzTargetUpdateStudioSchema` | `src/models/xamz-target-update-studio.ts` |

