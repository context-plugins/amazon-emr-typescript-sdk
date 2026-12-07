<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceGroupApi — operations

Accessor: `client.instanceGroupApi` · Source: `src/resources/instance-group-api.ts` · 3 operations · Request and error types: namespace `InstanceGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addInstanceGroups

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addInstanceGroups(request: InstanceGroupApi.AddInstanceGroupsRequest, options?: RequestOptions): ApiPromise<undefined, InstanceGroupApi.AddInstanceGroupsError>`
- **Wire**: `POST /#AddInstanceGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceGroupApi.AddInstanceGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceGroupApi.AddInstanceGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrInstanceGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrInstanceGroupApi` | `xAmzTargetAmazonEmrInstanceGroupApiSchema` | `src/models/xamz-target-amazon-emr-instance-group-api.ts` |

### listInstanceGroups

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstanceGroups(request: InstanceGroupApi.ListInstanceGroupsRequest, options?: RequestOptions): ApiPromise<undefined, InstanceGroupApi.ListInstanceGroupsError>`
- **Wire**: `POST /#ListInstanceGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceGroupApi.ListInstanceGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceGroupApi.ListInstanceGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstanceGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstanceGroups` | `xAmzTargetListInstanceGroupsSchema` | `src/models/xamz-target-list-instance-groups.ts` |

### modifyInstanceGroups

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyInstanceGroups(request: InstanceGroupApi.ModifyInstanceGroupsRequest, options?: RequestOptions): ApiPromise<undefined, InstanceGroupApi.ModifyInstanceGroupsError>`
- **Wire**: `POST /#ModifyInstanceGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceGroupApi.ModifyInstanceGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceGroupApi.ModifyInstanceGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyInstanceGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyInstanceGroups` | `xAmzTargetModifyInstanceGroupsSchema` | `src/models/xamz-target-modify-instance-groups.ts` |

