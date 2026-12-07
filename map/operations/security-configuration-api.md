<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecurityConfigurationApi — operations

Accessor: `client.securityConfigurationApi` · Source: `src/resources/security-configuration-api.ts` · 8 operations · Request and error types: namespace `SecurityConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-emr`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSecurityConfiguration

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSecurityConfiguration(request: SecurityConfigurationApi.CreateSecurityConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SecurityConfigurationApi.CreateSecurityConfigurationError>`
- **Wire**: `POST /#CreateSecurityConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.CreateSecurityConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.CreateSecurityConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonEmrSecurityConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonEmrSecurityConfigurationApi` | `xAmzTargetAmazonEmrSecurityConfigurationApiSchema` | `src/models/xamz-target-amazon-emr-security-configuration-api.ts` |

### createSecurityConfigurationAmazonEmrSecurityConfigurationApi

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSecurityConfigurationAmazonEmrSecurityConfigurationApi(request?: SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise<CreateSecurityConfigurationResponse, SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError>`
- **Wire**: `POST /securityconfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSecurityConfigurationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SecurityconfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SecurityconfigurationsRequest` | `securityconfigurationsRequestSchema` | `src/models/securityconfigurations-request.ts` |
| `CreateSecurityConfigurationResponse` | `createSecurityConfigurationResponseSchema` | `src/models/create-security-configuration-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSecurityConfiguration

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSecurityConfiguration(request: SecurityConfigurationApi.DeleteSecurityConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SecurityConfigurationApi.DeleteSecurityConfigurationError>`
- **Wire**: `POST /#DeleteSecurityConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.DeleteSecurityConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.DeleteSecurityConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSecurityConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSecurityConfiguration` | `xAmzTargetDeleteSecurityConfigurationSchema` | `src/models/xamz-target-delete-security-configuration.ts` |

### deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi(request: SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise<DeleteSecurityConfigurationResponse, SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError>`
- **Wire**: `DELETE /securityconfigurations/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSecurityConfigurationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSecurityConfigurationResponse` | `deleteSecurityConfigurationResponseSchema` | `src/models/delete-security-configuration-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeSecurityConfiguration

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSecurityConfiguration(request: SecurityConfigurationApi.DescribeSecurityConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, SecurityConfigurationApi.DescribeSecurityConfigurationError>`
- **Wire**: `POST /#DescribeSecurityConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.DescribeSecurityConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.DescribeSecurityConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSecurityConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSecurityConfiguration` | `xAmzTargetDescribeSecurityConfigurationSchema` | `src/models/xamz-target-describe-security-configuration.ts` |

### describeSecurityConfigurationAmazonEmrSecurityConfigurationApi

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSecurityConfigurationAmazonEmrSecurityConfigurationApi(request: SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise<DescribeSecurityConfigurationResponse, SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError>`
- **Wire**: `GET /securityconfigurations/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeSecurityConfigurationResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"resourceNotFoundException"` [400] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSecurityConfigurationResponse` | `describeSecurityConfigurationResponseSchema` | `src/models/describe-security-configuration-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listSecurityConfigurations

- **Server**: `defaultAmazonEmrAutoTerminationPolicyApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSecurityConfigurations(request: SecurityConfigurationApi.ListSecurityConfigurationsRequest, options?: RequestOptions): ApiPromise<undefined, SecurityConfigurationApi.ListSecurityConfigurationsError>`
- **Wire**: `POST /#ListSecurityConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.ListSecurityConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.ListSecurityConfigurationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSecurityConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSecurityConfigurations` | `xAmzTargetListSecurityConfigurationsSchema` | `src/models/xamz-target-list-security-configurations.ts` |

### listSecurityConfigurationsAmazonEmrSecurityConfigurationApi

- **Server**: `defaultAmazonEmrEndpointsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSecurityConfigurationsAmazonEmrSecurityConfigurationApi(request?: SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise<ListSecurityConfigurationsResponse, SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError>`
- **Wire**: `GET /securityconfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSecurityConfigurationsResponse`
- **Error**: `AmazonEmrError` with `kind: "api"`, an instance of `SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"emrContainersInternalServerException"` [500] `EmrContainersInternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `createdAfter` | `query` | `Date` (date-time) | no |
| `createdBefore` | `query` | `Date` (date-time) | no |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSecurityConfigurationsResponse` | `listSecurityConfigurationsResponseSchema` | `src/models/list-security-configurations-response.ts` |
| `EmrContainersInternalServerException` | `emrContainersInternalServerExceptionSchema` | `src/models/emr-containers-internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

