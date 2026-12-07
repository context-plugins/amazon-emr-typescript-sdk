<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceFleetApi — operations

Accessor: `client.instanceFleetApi` · Source: `src/resources/instance-fleet-api.ts` · 3 operations · Request and error types: namespace `InstanceFleetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addInstanceFleet

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addInstanceFleet(request: InstanceFleetApi.AddInstanceFleetRequest, options?: RequestOptions): ApiPromise<undefined, InstanceFleetApi.AddInstanceFleetError>`
- **Wire**: `POST /#AddInstanceFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceFleetApi.AddInstanceFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceFleetApi.AddInstanceFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrInstanceFleetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrInstanceFleetApi` | `xAmzTargetAmazonEmrInstanceFleetApiSchema` | `src/models/xamz-target-amazon-emr-instance-fleet-api.ts` |

### listInstanceFleets

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInstanceFleets(request: InstanceFleetApi.ListInstanceFleetsRequest, options?: RequestOptions): ApiPromise<undefined, InstanceFleetApi.ListInstanceFleetsError>`
- **Wire**: `POST /#ListInstanceFleets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceFleetApi.ListInstanceFleetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceFleetApi.ListInstanceFleetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInstanceFleets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInstanceFleets` | `xAmzTargetListInstanceFleetsSchema` | `src/models/xamz-target-list-instance-fleets.ts` |

### modifyInstanceFleet

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyInstanceFleet(request: InstanceFleetApi.ModifyInstanceFleetRequest, options?: RequestOptions): ApiPromise<undefined, InstanceFleetApi.ModifyInstanceFleetError>`
- **Wire**: `POST /#ModifyInstanceFleet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `InstanceFleetApi.ModifyInstanceFleetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceFleetApi.ModifyInstanceFleetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyInstanceFleet` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyInstanceFleet` | `xAmzTargetModifyInstanceFleetSchema` | `src/models/xamz-target-modify-instance-fleet.ts` |

