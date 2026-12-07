<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutoTerminationPolicyApi — operations

Accessor: `client.autoTerminationPolicyApi` · Source: `src/resources/auto-termination-policy-api.ts` · 3 operations · Request types: namespace `AutoTerminationPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAutoTerminationPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAutoTerminationPolicy(request: AutoTerminationPolicyApi.GetAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#GetAutoTerminationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AutoTerminationPolicyApi.GetAutoTerminationPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### putAutoTerminationPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAutoTerminationPolicy(request: AutoTerminationPolicyApi.PutAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#PutAutoTerminationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AutoTerminationPolicyApi.PutAutoTerminationPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAutoTerminationPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAutoTerminationPolicy` | `xAmzTargetPutAutoTerminationPolicySchema` | `src/models/xamz-target-put-auto-termination-policy.ts` |

### removeAutoTerminationPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeAutoTerminationPolicy(request: AutoTerminationPolicyApi.RemoveAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#RemoveAutoTerminationPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AutoTerminationPolicyApi.RemoveAutoTerminationPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveAutoTerminationPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveAutoTerminationPolicy` | `xAmzTargetRemoveAutoTerminationPolicySchema` | `src/models/xamz-target-remove-auto-termination-policy.ts` |

