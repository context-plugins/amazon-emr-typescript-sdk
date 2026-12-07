<!-- Generated file — do not edit; regenerated with the SDK. -->

# StepApi — operations

Accessor: `client.stepApi` · Source: `src/resources/step-api.ts` · 3 operations · Request and error types: namespace `StepApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelSteps

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelSteps(request: StepApi.CancelStepsRequest, options?: RequestOptions): ApiPromise<undefined, StepApi.CancelStepsError>`
- **Wire**: `POST /#CancelSteps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StepApi.CancelStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StepApi.CancelStepsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrStepApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrStepApi` | `xAmzTargetAmazonEmrStepApiSchema` | `src/models/xamz-target-amazon-emr-step-api.ts` |

### describeStep

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeStep(request: StepApi.DescribeStepRequest, options?: RequestOptions): ApiPromise<undefined, StepApi.DescribeStepError>`
- **Wire**: `POST /#DescribeStep`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StepApi.DescribeStepError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StepApi.DescribeStepRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeStep` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeStep` | `xAmzTargetDescribeStepSchema` | `src/models/xamz-target-describe-step.ts` |

### listSteps

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSteps(request: StepApi.ListStepsRequest, options?: RequestOptions): ApiPromise<undefined, StepApi.ListStepsError>`
- **Wire**: `POST /#ListSteps`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `StepApi.ListStepsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StepApi.ListStepsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSteps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSteps` | `xAmzTargetListStepsSchema` | `src/models/xamz-target-list-steps.ts` |

