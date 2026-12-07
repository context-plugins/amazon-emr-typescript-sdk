<!-- Generated file — do not edit; regenerated with the SDK. -->

# ManagedScalingPolicyApi — operations

Accessor: `client.managedScalingPolicyApi` · Source: `src/resources/managed-scaling-policy-api.ts` · 3 operations · Request types: namespace `ManagedScalingPolicyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getManagedScalingPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getManagedScalingPolicy(request: ManagedScalingPolicyApi.GetManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#GetManagedScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedScalingPolicyApi.GetManagedScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrManagedScalingPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrManagedScalingPolicyApi` | `xAmzTargetAmazonEmrManagedScalingPolicyApiSchema` | `src/models/xamz-target-amazon-emr-managed-scaling-policy-api.ts` |

### putManagedScalingPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putManagedScalingPolicy(request: ManagedScalingPolicyApi.PutManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#PutManagedScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedScalingPolicyApi.PutManagedScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutManagedScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutManagedScalingPolicy` | `xAmzTargetPutManagedScalingPolicySchema` | `src/models/xamz-target-put-managed-scaling-policy.ts` |

### removeManagedScalingPolicy

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeManagedScalingPolicy(request: ManagedScalingPolicyApi.RemoveManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#RemoveManagedScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ManagedScalingPolicyApi.RemoveManagedScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveManagedScalingPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveManagedScalingPolicy` | `xAmzTargetRemoveManagedScalingPolicySchema` | `src/models/xamz-target-remove-managed-scaling-policy.ts` |

