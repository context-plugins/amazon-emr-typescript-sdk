<!-- Generated file — do not edit; regenerated with the SDK. -->

# StudioSessionMapping — operations

Accessor: `client.studioSessionMapping` · Source: `src/resources/studio-session-mapping.ts` · 5 operations · Request and error types: namespace `StudioSessionMapping`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStudioSessionMapping

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createStudioSessionMapping(request: StudioSessionMapping.CreateStudioSessionMappingRequest, options?: RequestOptions): ApiPromise<undefined, StudioSessionMapping.CreateStudioSessionMappingError>`
- **Wire**: `POST /#CreateStudioSessionMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioSessionMapping.CreateStudioSessionMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioSessionMapping.CreateStudioSessionMappingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrStudioSessionMappingApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrStudioSessionMappingApi` | `xAmzTargetAmazonEmrStudioSessionMappingApiSchema` | `src/models/xamz-target-amazon-emr-studio-session-mapping-api.ts` |

### deleteStudioSessionMapping

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteStudioSessionMapping(request: StudioSessionMapping.DeleteStudioSessionMappingRequest, options?: RequestOptions): ApiPromise<undefined, StudioSessionMapping.DeleteStudioSessionMappingError>`
- **Wire**: `POST /#DeleteStudioSessionMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioSessionMapping.DeleteStudioSessionMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioSessionMapping.DeleteStudioSessionMappingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteStudioSessionMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteStudioSessionMapping` | `xAmzTargetDeleteStudioSessionMappingSchema` | `src/models/xamz-target-delete-studio-session-mapping.ts` |

### getStudioSessionMapping

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStudioSessionMapping(request: StudioSessionMapping.GetStudioSessionMappingRequest, options?: RequestOptions): ApiPromise<undefined, StudioSessionMapping.GetStudioSessionMappingError>`
- **Wire**: `POST /#GetStudioSessionMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioSessionMapping.GetStudioSessionMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioSessionMapping.GetStudioSessionMappingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetStudioSessionMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetStudioSessionMapping` | `xAmzTargetGetStudioSessionMappingSchema` | `src/models/xamz-target-get-studio-session-mapping.ts` |

### listStudioSessionMappings

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listStudioSessionMappings(request: StudioSessionMapping.ListStudioSessionMappingsRequest, options?: RequestOptions): ApiPromise<undefined, StudioSessionMapping.ListStudioSessionMappingsError>`
- **Wire**: `POST /#ListStudioSessionMappings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioSessionMapping.ListStudioSessionMappingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioSessionMapping.ListStudioSessionMappingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListStudioSessionMappings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListStudioSessionMappings` | `xAmzTargetListStudioSessionMappingsSchema` | `src/models/xamz-target-list-studio-session-mappings.ts` |

### updateStudioSessionMapping

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateStudioSessionMapping(request: StudioSessionMapping.UpdateStudioSessionMappingRequest, options?: RequestOptions): ApiPromise<undefined, StudioSessionMapping.UpdateStudioSessionMappingError>`
- **Wire**: `POST /#UpdateStudioSessionMapping`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StudioSessionMapping.UpdateStudioSessionMappingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StudioSessionMapping.UpdateStudioSessionMappingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateStudioSessionMapping` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateStudioSessionMapping` | `xAmzTargetUpdateStudioSessionMappingSchema` | `src/models/xamz-target-update-studio-session-mapping.ts` |

