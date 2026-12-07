# Reference

> Source: [AmazonEmrClient](src/client.ts)

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createApplication();
  // TODO: Handle 'response' of type CreateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApplicationsRequest](src/models/applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createApplication(request)`

- **OnSuccess**: <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: throws <code>[Applications.CreateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code>, with `result.value` of type <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an application. An application has to be in a stopped or created state in order to be deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .deleteApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that will be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DeleteApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApplication(request: Applications.GetApplicationRequest, options?: RequestOptions): ApiPromise&lt;GetApplicationResponse, Applications.GetApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a specified application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.getApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type GetApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.GetApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .getApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that will be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.getApplication(request)`

- **OnSuccess**: <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: throws <code>[Applications.GetApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.getApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetApplicationResponse, Applications.GetApplicationError&gt;</code>, with `result.value` of type <code>[GetApplicationResponse](src/models/get-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists applications based on a set of parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplications();
  // TODO: Handle 'response' of type ListApplicationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of application results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of applications that can be listed. |
| <code>states?</code> | <code>string[]</code> | An optional filter for application states. Note that if this filter contains multiple states, the resulting list will be grouped by the state. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApplication(request: Applications.UpdateApplicationRequest, options?: RequestOptions): ApiPromise&lt;UpdateApplicationResponse, Applications.UpdateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specified application. An application has to be in a stopped or created state in order to be updated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.updateApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type UpdateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.UpdateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .updateApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application to update. |
| <code>body?</code> | <code>[ApplicationsRequestUpdateApplication](src/models/applications-request-update-application.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.updateApplication(request)`

- **OnSuccess**: <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: throws <code>[Applications.UpdateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.updateApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateApplicationResponse, Applications.UpdateApplicationError&gt;</code>, with `result.value` of type <code>[UpdateApplicationResponse](src/models/update-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AutoTerminationPolicyApi

> Source: [AutoTerminationPolicyApi](src/resources/auto-termination-policy-api.ts)

<details>
<summary><code>getAutoTerminationPolicy(request: AutoTerminationPolicyApi.GetAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the auto-termination policy for an Amazon EMR cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoTerminationPolicyApi.getAutoTerminationPolicy({
    xAmzTarget: XAmzTarget.ElasticMapReduceGetAutoTerminationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoTerminationPolicyApi
  .getAutoTerminationPolicy({ xAmzTarget: XAmzTarget.ElasticMapReduceGetAutoTerminationPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoTerminationPolicyApi.getAutoTerminationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.autoTerminationPolicyApi.getAutoTerminationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAutoTerminationPolicy(request: AutoTerminationPolicyApi.PutAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Auto-termination is supported in Amazon EMR releases 5.30.0 and 6.1.0 and later. For more information, see Using an auto-termination policy. Creates or updates an auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see Control cluster termination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoTerminationPolicyApi.putAutoTerminationPolicy({
    xAmzTarget: XAmzTargetPutAutoTerminationPolicy.ElasticMapReducePutAutoTerminationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoTerminationPolicyApi
  .putAutoTerminationPolicy({
    xAmzTarget: XAmzTargetPutAutoTerminationPolicy.ElasticMapReducePutAutoTerminationPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAutoTerminationPolicy](src/models/xamz-target-put-auto-termination-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoTerminationPolicyApi.putAutoTerminationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.autoTerminationPolicyApi.putAutoTerminationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAutoTerminationPolicy(request: AutoTerminationPolicyApi.RemoveAutoTerminationPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an auto-termination policy from an Amazon EMR cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoTerminationPolicyApi.removeAutoTerminationPolicy({
    xAmzTarget: XAmzTargetRemoveAutoTerminationPolicy.ElasticMapReduceRemoveAutoTerminationPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoTerminationPolicyApi
  .removeAutoTerminationPolicy({
    xAmzTarget: XAmzTargetRemoveAutoTerminationPolicy.ElasticMapReduceRemoveAutoTerminationPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveAutoTerminationPolicy](src/models/xamz-target-remove-auto-termination-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoTerminationPolicyApi.removeAutoTerminationPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.autoTerminationPolicyApi.removeAutoTerminationPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Clusters

> Source: [Clusters](src/resources/clusters.ts)

<details>
<summary><code>describeCluster(request: Clusters.DescribeClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.DescribeClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.describeCluster({
    xAmzTarget: XAmzTargetAmazonEmrClustersApi.ElasticMapReduceDescribeCluster,
  });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.DescribeClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .describeCluster({ xAmzTarget: XAmzTargetAmazonEmrClustersApi.ElasticMapReduceDescribeCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrClustersApi](src/models/xamz-target-amazon-emr-clusters-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.describeCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.DescribeClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.describeCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.DescribeClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClusters(request: Clusters.ListClustersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.ListClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.listClusters({ xAmzTarget: XAmzTargetListClusters.ElasticMapReduceListClusters });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ListClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .listClusters({ xAmzTarget: XAmzTargetListClusters.ElasticMapReduceListClusters })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListClusters](src/models/xamz-target-list-clusters.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.listClusters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.ListClustersError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.listClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.ListClustersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyCluster(request: Clusters.ModifyClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.ModifyClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.modifyCluster({ xAmzTarget: XAmzTargetModifyCluster.ElasticMapReduceModifyCluster });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.ModifyClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .modifyCluster({ xAmzTarget: XAmzTargetModifyCluster.ElasticMapReduceModifyCluster })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyCluster](src/models/xamz-target-modify-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.modifyCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.ModifyClusterError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.modifyCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.ModifyClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>runJobFlow(request: Clusters.RunJobFlowRequest, options?: RequestOptions): ApiPromise&lt;undefined, Clusters.RunJobFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps specified. After the steps complete, the cluster stops and the HDFS partition is lost. To prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If the JobFlowInstancesConfig KeepJobFlowAliveWhenNoSteps parameter is set to TRUE, the cluster transitions to the WAITING state rather than shutting down after the steps have completed. For additional protection, you can set the JobFlowInstancesConfig TerminationProtected parameter to TRUE to lock the cluster and prevent it from being terminated by API call, user intervention, or in the event of a job flow error. A maximum of 256 steps are allowed in each job flow. If your cluster is long-running (such as a Hive data warehouse) or complex, you may require more than 256 steps to process your data. You can bypass the 256-step limitation in various ways, including using the SSH shell to connect to the master node and submitting queries directly to the software running on the master node, such as Hive and Hadoop. For long-running clusters, we recommend that you periodically store your results. The instance fleets co

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.clusters.runJobFlow({ xAmzTarget: XAmzTargetRunJobFlow.ElasticMapReduceRunJobFlow });
} catch (err) {
  // TODO: Handle 'err' of type Clusters.RunJobFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.clusters
  .runJobFlow({ xAmzTarget: XAmzTargetRunJobFlow.ElasticMapReduceRunJobFlow })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRunJobFlow](src/models/xamz-target-run-job-flow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.clusters.runJobFlow(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Clusters.RunJobFlowError](src/resources/clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.clusters.runJobFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Clusters.RunJobFlowError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Endpoints

> Source: [Endpoints](src/resources/endpoints.ts)

<details>
<summary><code>createManagedEndpoint(request: Endpoints.CreateManagedEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateManagedEndpointResponse, Endpoints.CreateManagedEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.createManagedEndpoint({ virtualClusterId: "some example string" });
  // TODO: Handle 'response' of type CreateManagedEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.CreateManagedEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .createManagedEndpoint({ virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateManagedEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the virtual cluster for which a managed endpoint is created. |
| <code>body?</code> | <code>[VirtualclustersEndpointsRequest](src/models/virtualclusters-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.createManagedEndpoint(request)`

- **OnSuccess**: <code>[CreateManagedEndpointResponse](src/models/create-managed-endpoint-response.ts)</code>
- **OnError**: throws <code>[Endpoints.CreateManagedEndpointError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.createManagedEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateManagedEndpointResponse, Endpoints.CreateManagedEndpointError&gt;</code>, with `result.value` of type <code>[CreateManagedEndpointResponse](src/models/create-managed-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteManagedEndpoint(request: Endpoints.DeleteManagedEndpointRequest, options?: RequestOptions): ApiPromise&lt;DeleteManagedEndpointResponse, Endpoints.DeleteManagedEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.deleteManagedEndpoint({
    id: "some example string",
    virtualClusterId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteManagedEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.DeleteManagedEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .deleteManagedEndpoint({ id: "some example string", virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteManagedEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the managed endpoint. |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the endpoint's virtual cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.deleteManagedEndpoint(request)`

- **OnSuccess**: <code>[DeleteManagedEndpointResponse](src/models/delete-managed-endpoint-response.ts)</code>
- **OnError**: throws <code>[Endpoints.DeleteManagedEndpointError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.deleteManagedEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteManagedEndpointResponse, Endpoints.DeleteManagedEndpointError&gt;</code>, with `result.value` of type <code>[DeleteManagedEndpointResponse](src/models/delete-managed-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeManagedEndpoint(request: Endpoints.DescribeManagedEndpointRequest, options?: RequestOptions): ApiPromise&lt;DescribeManagedEndpointResponse, Endpoints.DescribeManagedEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.describeManagedEndpoint({
    id: "some example string",
    virtualClusterId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeManagedEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.DescribeManagedEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .describeManagedEndpoint({ id: "some example string", virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeManagedEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | This output displays ID of the managed endpoint. |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the endpoint's virtual cluster. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.describeManagedEndpoint(request)`

- **OnSuccess**: <code>[DescribeManagedEndpointResponse](src/models/describe-managed-endpoint-response.ts)</code>
- **OnError**: throws <code>[Endpoints.DescribeManagedEndpointError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.describeManagedEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeManagedEndpointResponse, Endpoints.DescribeManagedEndpointError&gt;</code>, with `result.value` of type <code>[DescribeManagedEndpointResponse](src/models/describe-managed-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionEndpoint(request: Endpoints.GetSessionEndpointRequest, options?: RequestOptions): ApiPromise&lt;GetSessionEndpointResponse, Endpoints.GetSessionEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the session endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a client to the session. Call this operation again when the authentication token expires to obtain a new token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.getSessionEndpoint({
    applicationId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.GetSessionEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .getSessionEndpoint({ applicationId: "some example string", sessionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that the session belongs to. |
| <code>sessionId</code> | <code>string</code> | The ID of the session. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.getSessionEndpoint(request)`

- **OnSuccess**: <code>[GetSessionEndpointResponse](src/models/get-session-endpoint-response.ts)</code>
- **OnError**: throws <code>[Endpoints.GetSessionEndpointError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.getSessionEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionEndpointResponse, Endpoints.GetSessionEndpointError&gt;</code>, with `result.value` of type <code>[GetSessionEndpointResponse](src/models/get-session-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listManagedEndpoints(request: Endpoints.ListManagedEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListManagedEndpointsResponse, Endpoints.ListManagedEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.endpoints.listManagedEndpoints({ virtualClusterId: "some example string" });
  // TODO: Handle 'response' of type ListManagedEndpointsResponse
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.ListManagedEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .listManagedEndpoints({ virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListManagedEndpointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the virtual cluster. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | The date and time before which the endpoints are created. |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | The date and time after which the endpoints are created. |
| <code>types?</code> | <code>string[]</code> | The types of the managed endpoints. |
| <code>states?</code> | <code>[StateListManagedEndpoints](src/models/state-list-managed-endpoints.ts)[]</code> | The states of the managed endpoints. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of managed endpoints that can be listed. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of managed endpoints to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.listManagedEndpoints(request)`

- **OnSuccess**: <code>[ListManagedEndpointsResponse](src/models/list-managed-endpoints-response.ts)</code>
- **OnError**: throws <code>[Endpoints.ListManagedEndpointsError](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.listManagedEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListManagedEndpointsResponse, Endpoints.ListManagedEndpointsError&gt;</code>, with `result.value` of type <code>[ListManagedEndpointsResponse](src/models/list-managed-endpoints-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InstanceFleetApi

> Source: [InstanceFleetApi](src/resources/instance-fleet-api.ts)

<details>
<summary><code>addInstanceFleet(request: InstanceFleetApi.AddInstanceFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceFleetApi.AddInstanceFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an instance fleet to a running cluster. The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceFleetApi.addInstanceFleet({
    xAmzTarget: XAmzTargetAmazonEmrInstanceFleetApi.ElasticMapReduceAddInstanceFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceFleetApi.AddInstanceFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceFleetApi
  .addInstanceFleet({ xAmzTarget: XAmzTargetAmazonEmrInstanceFleetApi.ElasticMapReduceAddInstanceFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrInstanceFleetApi](src/models/xamz-target-amazon-emr-instance-fleet-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceFleetApi.addInstanceFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceFleetApi.AddInstanceFleetError](src/resources/instance-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceFleetApi.addInstanceFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceFleetApi.AddInstanceFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceFleets(request: InstanceFleetApi.ListInstanceFleetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceFleetApi.ListInstanceFleetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all available details about the instance fleets in a cluster. The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceFleetApi.listInstanceFleets({
    xAmzTarget: XAmzTargetListInstanceFleets.ElasticMapReduceListInstanceFleets,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceFleetApi.ListInstanceFleetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceFleetApi
  .listInstanceFleets({ xAmzTarget: XAmzTargetListInstanceFleets.ElasticMapReduceListInstanceFleets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstanceFleets](src/models/xamz-target-list-instance-fleets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceFleetApi.listInstanceFleets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceFleetApi.ListInstanceFleetsError](src/resources/instance-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceFleetApi.listInstanceFleets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceFleetApi.ListInstanceFleetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyInstanceFleet(request: InstanceFleetApi.ModifyInstanceFleetRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceFleetApi.ModifyInstanceFleetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically. The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceFleetApi.modifyInstanceFleet({
    xAmzTarget: XAmzTargetModifyInstanceFleet.ElasticMapReduceModifyInstanceFleet,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceFleetApi.ModifyInstanceFleetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceFleetApi
  .modifyInstanceFleet({ xAmzTarget: XAmzTargetModifyInstanceFleet.ElasticMapReduceModifyInstanceFleet })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyInstanceFleet](src/models/xamz-target-modify-instance-fleet.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceFleetApi.modifyInstanceFleet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceFleetApi.ModifyInstanceFleetError](src/resources/instance-fleet-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceFleetApi.modifyInstanceFleet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceFleetApi.ModifyInstanceFleetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InstanceGroupApi

> Source: [InstanceGroupApi](src/resources/instance-group-api.ts)

<details>
<summary><code>addInstanceGroups(request: InstanceGroupApi.AddInstanceGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceGroupApi.AddInstanceGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more instance groups to a running cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceGroupApi.addInstanceGroups({
    xAmzTarget: XAmzTargetAmazonEmrInstanceGroupApi.ElasticMapReduceAddInstanceGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceGroupApi.AddInstanceGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceGroupApi
  .addInstanceGroups({ xAmzTarget: XAmzTargetAmazonEmrInstanceGroupApi.ElasticMapReduceAddInstanceGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrInstanceGroupApi](src/models/xamz-target-amazon-emr-instance-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceGroupApi.addInstanceGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceGroupApi.AddInstanceGroupsError](src/resources/instance-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceGroupApi.addInstanceGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceGroupApi.AddInstanceGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstanceGroups(request: InstanceGroupApi.ListInstanceGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceGroupApi.ListInstanceGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides all available details about the instance groups in a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceGroupApi.listInstanceGroups({
    xAmzTarget: XAmzTargetListInstanceGroups.ElasticMapReduceListInstanceGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceGroupApi.ListInstanceGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceGroupApi
  .listInstanceGroups({ xAmzTarget: XAmzTargetListInstanceGroups.ElasticMapReduceListInstanceGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstanceGroups](src/models/xamz-target-list-instance-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceGroupApi.listInstanceGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceGroupApi.ListInstanceGroupsError](src/resources/instance-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceGroupApi.listInstanceGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceGroupApi.ListInstanceGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyInstanceGroups(request: InstanceGroupApi.ModifyInstanceGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceGroupApi.ModifyInstanceGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceGroupApi.modifyInstanceGroups({
    xAmzTarget: XAmzTargetModifyInstanceGroups.ElasticMapReduceModifyInstanceGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceGroupApi.ModifyInstanceGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceGroupApi
  .modifyInstanceGroups({ xAmzTarget: XAmzTargetModifyInstanceGroups.ElasticMapReduceModifyInstanceGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyInstanceGroups](src/models/xamz-target-modify-instance-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceGroupApi.modifyInstanceGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceGroupApi.ModifyInstanceGroupsError](src/resources/instance-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceGroupApi.modifyInstanceGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceGroupApi.ModifyInstanceGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## JobTemplates

> Source: [JobTemplates](src/resources/job-templates.ts)

<details>
<summary><code>createJobTemplate(request?: JobTemplates.CreateJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.createJobTemplate();
  // TODO: Handle 'response' of type CreateJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.CreateJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.createJobTemplate().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobtemplatesRequest](src/models/jobtemplates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.createJobTemplate(request)`

- **OnSuccess**: <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.CreateJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.createJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateJobTemplateResponse, JobTemplates.CreateJobTemplateError&gt;</code>, with `result.value` of type <code>[CreateJobTemplateResponse](src/models/create-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteJobTemplate(request: JobTemplates.DeleteJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;DeleteJobTemplateResponse, JobTemplates.DeleteJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.deleteJobTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type DeleteJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.DeleteJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.deleteJobTemplate({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the job template that will be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.deleteJobTemplate(request)`

- **OnSuccess**: <code>[DeleteJobTemplateResponse](src/models/delete-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.DeleteJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.deleteJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteJobTemplateResponse, JobTemplates.DeleteJobTemplateError&gt;</code>, with `result.value` of type <code>[DeleteJobTemplateResponse](src/models/delete-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobTemplate(request: JobTemplates.DescribeJobTemplateRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.describeJobTemplate({ id: "some example string" });
  // TODO: Handle 'response' of type DescribeJobTemplateResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.DescribeJobTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.describeJobTemplate({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobTemplateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the job template that will be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.describeJobTemplate(request)`

- **OnSuccess**: <code>[DescribeJobTemplateResponse](src/models/describe-job-template-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.DescribeJobTemplateError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.describeJobTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobTemplateResponse, JobTemplates.DescribeJobTemplateError&gt;</code>, with `result.value` of type <code>[DescribeJobTemplateResponse](src/models/describe-job-template-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobTemplates(request?: JobTemplates.ListJobTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobTemplates.listJobTemplates();
  // TODO: Handle 'response' of type ListJobTemplatesResponse
} catch (err) {
  // TODO: Handle 'err' of type JobTemplates.ListJobTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobTemplates.listJobTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobTemplatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | The date and time after which the job templates were created. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | The date and time before which the job templates were created. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of job templates that can be listed. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of job templates to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobTemplates.listJobTemplates(request)`

- **OnSuccess**: <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: throws <code>[JobTemplates.ListJobTemplatesError](src/resources/job-templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobTemplates.listJobTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobTemplatesResponse, JobTemplates.ListJobTemplatesError&gt;</code>, with `result.value` of type <code>[ListJobTemplatesResponse](src/models/list-job-templates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobruns

> Source: [Jobruns](src/resources/jobruns.ts)

<details>
<summary><code>cancelJobRun(request: Jobruns.CancelJobRunRequest, options?: RequestOptions): ApiPromise&lt;CancelJobRunResponse, Jobruns.CancelJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.cancelJobRun({
    id: "some example string",
    virtualClusterId: "some example string",
  });
  // TODO: Handle 'response' of type CancelJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.CancelJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .cancelJobRun({ id: "some example string", virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the job run to cancel. |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the virtual cluster for which the job run will be canceled. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.cancelJobRun(request)`

- **OnSuccess**: <code>[CancelJobRunResponse](src/models/cancel-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.CancelJobRunError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.cancelJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelJobRunResponse, Jobruns.CancelJobRunError&gt;</code>, with `result.value` of type <code>[CancelJobRunResponse](src/models/cancel-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelJobRunAmazonEmrJobrunsApi(request: Jobruns.CancelJobRunAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise&lt;EmrServerlessCancelJobRunResponse, Jobruns.CancelJobRunAmazonEmrJobrunsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a job run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.cancelJobRunAmazonEmrJobrunsApi({
    applicationId: "some example string",
    jobRunId: "some example string",
  });
  // TODO: Handle 'response' of type EmrServerlessCancelJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.CancelJobRunAmazonEmrJobrunsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .cancelJobRunAmazonEmrJobrunsApi({ applicationId: "some example string", jobRunId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EmrServerlessCancelJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application on which the job run will be canceled. |
| <code>jobRunId</code> | <code>string</code> | The ID of the job run to cancel. |
| <code>shutdownGracePeriodInSeconds?</code> | <code>number</code> | The duration in seconds to wait before forcefully terminating the job after cancellation is requested. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.cancelJobRunAmazonEmrJobrunsApi(request)`

- **OnSuccess**: <code>[EmrServerlessCancelJobRunResponse](src/models/emr-serverless-cancel-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.CancelJobRunAmazonEmrJobrunsApiError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.cancelJobRunAmazonEmrJobrunsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EmrServerlessCancelJobRunResponse, Jobruns.CancelJobRunAmazonEmrJobrunsApiError&gt;</code>, with `result.value` of type <code>[EmrServerlessCancelJobRunResponse](src/models/emr-serverless-cancel-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobRun(request: Jobruns.DescribeJobRunRequest, options?: RequestOptions): ApiPromise&lt;DescribeJobRunResponse, Jobruns.DescribeJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.describeJobRun({
    id: "some example string",
    virtualClusterId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.DescribeJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .describeJobRun({ id: "some example string", virtualClusterId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the job run request. |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the virtual cluster for which the job run is submitted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.describeJobRun(request)`

- **OnSuccess**: <code>[DescribeJobRunResponse](src/models/describe-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.DescribeJobRunError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.describeJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeJobRunResponse, Jobruns.DescribeJobRunError&gt;</code>, with `result.value` of type <code>[DescribeJobRunResponse](src/models/describe-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getJobRun(request: Jobruns.GetJobRunRequest, options?: RequestOptions): ApiPromise&lt;GetJobRunResponse, Jobruns.GetJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a job run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.getJobRun({
    applicationId: "some example string",
    jobRunId: "some example string",
  });
  // TODO: Handle 'response' of type GetJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.GetJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .getJobRun({ applicationId: "some example string", jobRunId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application on which the job run is submitted. |
| <code>jobRunId</code> | <code>string</code> | The ID of the job run. |
| <code>attempt?</code> | <code>number</code> | An optimal parameter that indicates the amount of attempts for the job. If not specified, this value defaults to the attempt of the latest job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.getJobRun(request)`

- **OnSuccess**: <code>[GetJobRunResponse](src/models/get-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.GetJobRunError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.getJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetJobRunResponse, Jobruns.GetJobRunError&gt;</code>, with `result.value` of type <code>[GetJobRunResponse](src/models/get-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobRuns(request: Jobruns.ListJobRunsRequest, options?: RequestOptions): ApiPromise&lt;ListJobRunsResponse, Jobruns.ListJobRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.listJobRuns({ virtualClusterId: "some example string" });
  // TODO: Handle 'response' of type ListJobRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.ListJobRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns.listJobRuns({ virtualClusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>virtualClusterId</code> | <code>string</code> | The ID of the virtual cluster for which to list the job run. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | The date and time before which the job runs were submitted. |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | The date and time after which the job runs were submitted. |
| <code>name?</code> | <code>string</code> | The name of the job run. |
| <code>states?</code> | <code>[StateListJobRuns](src/models/state-list-job-runs.ts)[]</code> | The states of the job run. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of job runs that can be listed. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of job runs to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.listJobRuns(request)`

- **OnSuccess**: <code>[ListJobRunsResponse](src/models/list-job-runs-response.ts)</code>
- **OnError**: throws <code>[Jobruns.ListJobRunsError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.listJobRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobRunsResponse, Jobruns.ListJobRunsError&gt;</code>, with `result.value` of type <code>[ListJobRunsResponse](src/models/list-job-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobRunsAmazonEmrJobrunsApi(request: Jobruns.ListJobRunsAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise&lt;EmrServerlessListJobRunsResponse, Jobruns.ListJobRunsAmazonEmrJobrunsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists job runs based on a set of parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.listJobRunsAmazonEmrJobrunsApi({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type EmrServerlessListJobRunsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.ListJobRunsAmazonEmrJobrunsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .listJobRunsAmazonEmrJobrunsApi({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EmrServerlessListJobRunsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application for which to list the job run. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of job run results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of job runs that can be listed. |
| <code>createdAtAfter?</code> | <code>Date</code> (date-time) | The lower bound of the option to filter by creation date and time. |
| <code>createdAtBefore?</code> | <code>Date</code> (date-time) | The upper bound of the option to filter by creation date and time. |
| <code>states?</code> | <code>string[]</code> | An optional filter for job run states. Note that if this filter contains multiple states, the resulting list will be grouped by the state. |
| <code>mode?</code> | <code>string</code> | The mode of the job runs to list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.listJobRunsAmazonEmrJobrunsApi(request)`

- **OnSuccess**: <code>[EmrServerlessListJobRunsResponse](src/models/emr-serverless-list-job-runs-response.ts)</code>
- **OnError**: throws <code>[Jobruns.ListJobRunsAmazonEmrJobrunsApiError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.listJobRunsAmazonEmrJobrunsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EmrServerlessListJobRunsResponse, Jobruns.ListJobRunsAmazonEmrJobrunsApiError&gt;</code>, with `result.value` of type <code>[EmrServerlessListJobRunsResponse](src/models/emr-serverless-list-job-runs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJobRun(request: Jobruns.StartJobRunRequest, options?: RequestOptions): ApiPromise&lt;StartJobRunResponse, Jobruns.StartJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.startJobRun({ virtualClusterId: "some example string" });
  // TODO: Handle 'response' of type StartJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.StartJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns.startJobRun({ virtualClusterId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>virtualClusterId</code> | <code>string</code> | The virtual cluster ID for which the job run request is submitted. |
| <code>body?</code> | <code>[VirtualclustersJobrunsRequest](src/models/virtualclusters-jobruns-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.startJobRun(request)`

- **OnSuccess**: <code>[StartJobRunResponse](src/models/start-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.StartJobRunError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.startJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartJobRunResponse, Jobruns.StartJobRunError&gt;</code>, with `result.value` of type <code>[StartJobRunResponse](src/models/start-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startJobRunAmazonEmrJobrunsApi(request: Jobruns.StartJobRunAmazonEmrJobrunsApiRequest, options?: RequestOptions): ApiPromise&lt;EmrServerlessStartJobRunResponse, Jobruns.StartJobRunAmazonEmrJobrunsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a job run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobruns.startJobRunAmazonEmrJobrunsApi({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type EmrServerlessStartJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobruns.StartJobRunAmazonEmrJobrunsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobruns
  .startJobRunAmazonEmrJobrunsApi({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EmrServerlessStartJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application on which to run the job. |
| <code>body?</code> | <code>[ApplicationsJobrunsRequest](src/models/applications-jobruns-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobruns.startJobRunAmazonEmrJobrunsApi(request)`

- **OnSuccess**: <code>[EmrServerlessStartJobRunResponse](src/models/emr-serverless-start-job-run-response.ts)</code>
- **OnError**: throws <code>[Jobruns.StartJobRunAmazonEmrJobrunsApiError](src/resources/jobruns.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobruns.startJobRunAmazonEmrJobrunsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EmrServerlessStartJobRunResponse, Jobruns.StartJobRunAmazonEmrJobrunsApiError&gt;</code>, with `result.value` of type <code>[EmrServerlessStartJobRunResponse](src/models/emr-serverless-start-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ManagedScalingPolicyApi

> Source: [ManagedScalingPolicyApi](src/resources/managed-scaling-policy-api.ts)

<details>
<summary><code>getManagedScalingPolicy(request: ManagedScalingPolicyApi.GetManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches the attached managed scaling policy for an Amazon EMR cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedScalingPolicyApi.getManagedScalingPolicy({
    xAmzTarget: XAmzTargetAmazonEmrManagedScalingPolicyApi.ElasticMapReduceGetManagedScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedScalingPolicyApi
  .getManagedScalingPolicy({
    xAmzTarget: XAmzTargetAmazonEmrManagedScalingPolicyApi.ElasticMapReduceGetManagedScalingPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrManagedScalingPolicyApi](src/models/xamz-target-amazon-emr-managed-scaling-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedScalingPolicyApi.getManagedScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.managedScalingPolicyApi.getManagedScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putManagedScalingPolicy(request: ManagedScalingPolicyApi.PutManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as Amazon EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedScalingPolicyApi.putManagedScalingPolicy({
    xAmzTarget: XAmzTargetPutManagedScalingPolicy.ElasticMapReducePutManagedScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedScalingPolicyApi
  .putManagedScalingPolicy({
    xAmzTarget: XAmzTargetPutManagedScalingPolicy.ElasticMapReducePutManagedScalingPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutManagedScalingPolicy](src/models/xamz-target-put-managed-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedScalingPolicyApi.putManagedScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.managedScalingPolicyApi.putManagedScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeManagedScalingPolicy(request: ManagedScalingPolicyApi.RemoveManagedScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a managed scaling policy from a specified Amazon EMR cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.managedScalingPolicyApi.removeManagedScalingPolicy({
    xAmzTarget: XAmzTargetRemoveManagedScalingPolicy.ElasticMapReduceRemoveManagedScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.managedScalingPolicyApi
  .removeManagedScalingPolicy({
    xAmzTarget: XAmzTargetRemoveManagedScalingPolicy.ElasticMapReduceRemoveManagedScalingPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveManagedScalingPolicy](src/models/xamz-target-remove-managed-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.managedScalingPolicyApi.removeManagedScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.managedScalingPolicyApi.removeManagedScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NotebookExecutionApi

> Source: [NotebookExecutionApi](src/resources/notebook-execution-api.ts)

<details>
<summary><code>describeNotebookExecution(request: NotebookExecutionApi.DescribeNotebookExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookExecutionApi.DescribeNotebookExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides details of a notebook execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookExecutionApi.describeNotebookExecution({
    xAmzTarget: XAmzTargetAmazonEmrNotebookExecutionApi.ElasticMapReduceDescribeNotebookExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookExecutionApi.DescribeNotebookExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookExecutionApi
  .describeNotebookExecution({
    xAmzTarget: XAmzTargetAmazonEmrNotebookExecutionApi.ElasticMapReduceDescribeNotebookExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrNotebookExecutionApi](src/models/xamz-target-amazon-emr-notebook-execution-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookExecutionApi.describeNotebookExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookExecutionApi.DescribeNotebookExecutionError](src/resources/notebook-execution-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookExecutionApi.describeNotebookExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookExecutionApi.DescribeNotebookExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listNotebookExecutions(request: NotebookExecutionApi.ListNotebookExecutionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookExecutionApi.ListNotebookExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple ListNotebookExecutions calls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookExecutionApi.listNotebookExecutions({
    xAmzTarget: XAmzTargetListNotebookExecutions.ElasticMapReduceListNotebookExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookExecutionApi.ListNotebookExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookExecutionApi
  .listNotebookExecutions({
    xAmzTarget: XAmzTargetListNotebookExecutions.ElasticMapReduceListNotebookExecutions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListNotebookExecutions](src/models/xamz-target-list-notebook-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookExecutionApi.listNotebookExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookExecutionApi.ListNotebookExecutionsError](src/resources/notebook-execution-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookExecutionApi.listNotebookExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookExecutionApi.ListNotebookExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startNotebookExecution(request: NotebookExecutionApi.StartNotebookExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookExecutionApi.StartNotebookExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a notebook execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookExecutionApi.startNotebookExecution({
    xAmzTarget: XAmzTargetStartNotebookExecution.ElasticMapReduceStartNotebookExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookExecutionApi.StartNotebookExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookExecutionApi
  .startNotebookExecution({
    xAmzTarget: XAmzTargetStartNotebookExecution.ElasticMapReduceStartNotebookExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartNotebookExecution](src/models/xamz-target-start-notebook-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookExecutionApi.startNotebookExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookExecutionApi.StartNotebookExecutionError](src/resources/notebook-execution-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookExecutionApi.startNotebookExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookExecutionApi.StartNotebookExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopNotebookExecution(request: NotebookExecutionApi.StopNotebookExecutionRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotebookExecutionApi.StopNotebookExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a notebook execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notebookExecutionApi.stopNotebookExecution({
    xAmzTarget: XAmzTargetStopNotebookExecution.ElasticMapReduceStopNotebookExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type NotebookExecutionApi.StopNotebookExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notebookExecutionApi
  .stopNotebookExecution({
    xAmzTarget: XAmzTargetStopNotebookExecution.ElasticMapReduceStopNotebookExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopNotebookExecution](src/models/xamz-target-stop-notebook-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notebookExecutionApi.stopNotebookExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotebookExecutionApi.StopNotebookExecutionError](src/resources/notebook-execution-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notebookExecutionApi.stopNotebookExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotebookExecutionApi.StopNotebookExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addJobFlowSteps(request: Operations.AddJobFlowStepsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddJobFlowStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

AddJobFlowSteps adds new steps to a running cluster. A maximum of 256 steps are allowed in each job flow. If your cluster is long-running (such as a Hive data warehouse) or complex, you may require more than 256 steps to process your data. You can bypass the 256-step limitation in various ways, including using SSH to connect to the master node and submitting queries directly to the software running on the master node, such as Hive and Hadoop. A step specifies the location of a JAR file stored either on the master node of the cluster or in Amazon S3. Each step is performed by the main function of the main class of the JAR file. The main class can be specified either in the manifest of the JAR or by using the MainFunction parameter of the step. Amazon EMR executes each step in the order listed. For a step to be considered complete, the main function must exit with a zero exit code and all Hadoop jobs started while the step was running must have completed and run successfully. You can only add steps to a cluster that is in one of the following states: STARTING, BOOTSTRAPPING, RUNNING, or WAITING. The string values passed into HadoopJarStep object cannot exceed a total of 10240 charact

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addJobFlowSteps({
    xAmzTarget: XAmzTargetAddJobFlowSteps.ElasticMapReduceAddJobFlowSteps,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddJobFlowStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addJobFlowSteps({ xAmzTarget: XAmzTargetAddJobFlowSteps.ElasticMapReduceAddJobFlowSteps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddJobFlowSteps](src/models/xamz-target-add-job-flow-steps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addJobFlowSteps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddJobFlowStepsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addJobFlowSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddJobFlowStepsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addTags(request: Operations.AddTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addTags({ xAmzTarget: XAmzTargetAddTags.ElasticMapReduceAddTags });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addTags({ xAmzTarget: XAmzTargetAddTags.ElasticMapReduceAddTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddTags](src/models/xamz-target-add-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPersistentAppUi(request: Operations.CreatePersistentAppUiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreatePersistentAppUiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a persistent application user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createPersistentAppUi({
    xAmzTarget: XAmzTargetCreatePersistentAppUi.ElasticMapReduceCreatePersistentAppUi,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePersistentAppUiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPersistentAppUi({
    xAmzTarget: XAmzTargetCreatePersistentAppUi.ElasticMapReduceCreatePersistentAppUi,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePersistentAppUi](src/models/xamz-target-create-persistent-app-ui.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPersistentAppUi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreatePersistentAppUiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPersistentAppUi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreatePersistentAppUiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeJobFlows(request: Operations.DescribeJobFlowsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeJobFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API is no longer supported and will eventually be removed. We recommend you use ListClusters, DescribeCluster, ListSteps, ListInstanceGroups and ListBootstrapActions instead. DescribeJobFlows returns a list of job flows that match all of the supplied parameters. The parameters can include a list of job flow IDs, job flow states, and restrictions on job flow creation date and time. Regardless of supplied parameters, only job flows created within the last two months are returned. If no parameters are supplied, then job flows matching either of the following criteria are returned: Job flows created and completed in the last two weeks Job flows created within the last two months that are in one of the following states: RUNNING, WAITING, SHUTTING_DOWN, STARTING Amazon EMR can return a maximum of 512 job flow descriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeJobFlows({
    xAmzTarget: XAmzTargetDescribeJobFlows.ElasticMapReduceDescribeJobFlows,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeJobFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeJobFlows({ xAmzTarget: XAmzTargetDescribeJobFlows.ElasticMapReduceDescribeJobFlows })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeJobFlows](src/models/xamz-target-describe-job-flows.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeJobFlows(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeJobFlowsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeJobFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeJobFlowsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePersistentAppUi(request: Operations.DescribePersistentAppUiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribePersistentAppUiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a persistent application user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describePersistentAppUi({
    xAmzTarget: XAmzTargetDescribePersistentAppUi.ElasticMapReduceDescribePersistentAppUi,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribePersistentAppUiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describePersistentAppUi({
    xAmzTarget: XAmzTargetDescribePersistentAppUi.ElasticMapReduceDescribePersistentAppUi,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePersistentAppUi](src/models/xamz-target-describe-persistent-app-ui.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describePersistentAppUi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribePersistentAppUiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describePersistentAppUi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribePersistentAppUiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReleaseLabel(request: Operations.DescribeReleaseLabelRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeReleaseLabelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides Amazon EMR release label details, such as the releases available the Region where the API request is run, and the available applications for a specific Amazon EMR release label. Can also list Amazon EMR releases that support a specified version of Spark.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeReleaseLabel({
    xAmzTarget: XAmzTargetDescribeReleaseLabel.ElasticMapReduceDescribeReleaseLabel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeReleaseLabelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeReleaseLabel({ xAmzTarget: XAmzTargetDescribeReleaseLabel.ElasticMapReduceDescribeReleaseLabel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReleaseLabel](src/models/xamz-target-describe-release-label.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeReleaseLabel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeReleaseLabelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeReleaseLabel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeReleaseLabelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBlockPublicAccessConfiguration(request: Operations.GetBlockPublicAccessConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetBlockPublicAccessConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getBlockPublicAccessConfiguration({
    xAmzTarget: XAmzTargetGetBlockPublicAccessConfiguration.ElasticMapReduceGetBlockPublicAccessConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBlockPublicAccessConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBlockPublicAccessConfiguration({
    xAmzTarget: XAmzTargetGetBlockPublicAccessConfiguration.ElasticMapReduceGetBlockPublicAccessConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBlockPublicAccessConfiguration](src/models/xamz-target-get-block-public-access-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBlockPublicAccessConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetBlockPublicAccessConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBlockPublicAccessConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetBlockPublicAccessConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClusterSessionCredentials(request: Operations.GetClusterSessionCredentialsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetClusterSessionCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getClusterSessionCredentials({
    xAmzTarget: XAmzTargetGetClusterSessionCredentials.ElasticMapReduceGetClusterSessionCredentials,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetClusterSessionCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getClusterSessionCredentials({
    xAmzTarget: XAmzTargetGetClusterSessionCredentials.ElasticMapReduceGetClusterSessionCredentials,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetClusterSessionCredentials](src/models/xamz-target-get-cluster-session-credentials.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getClusterSessionCredentials(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetClusterSessionCredentialsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getClusterSessionCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetClusterSessionCredentialsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDashboardForJobRun(request: Operations.GetDashboardForJobRunRequest, options?: RequestOptions): ApiPromise&lt;GetDashboardForJobRunResponse, Operations.GetDashboardForJobRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and returns a URL that you can use to access the application UIs for a job run. For jobs in a running state, the application UI is a live user interface such as the Spark or Tez web UI. For completed jobs, the application UI is a persistent application user interface such as the Spark History Server or persistent Tez UI. The URL is valid for one hour after you generate it. To access the application UI after that hour elapses, you must invoke the API again to generate a new URL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getDashboardForJobRun({
    applicationId: "some example string",
    jobRunId: "some example string",
  });
  // TODO: Handle 'response' of type GetDashboardForJobRunResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDashboardForJobRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDashboardForJobRun({ applicationId: "some example string", jobRunId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDashboardForJobRunResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application. |
| <code>jobRunId</code> | <code>string</code> | The ID of the job run. |
| <code>attempt?</code> | <code>number</code> | An optimal parameter that indicates the amount of attempts for the job. If not specified, this value defaults to the attempt of the latest job. |
| <code>accessSystemProfileLogs?</code> | <code>boolean</code> | Allows access to system profile logs for Lake Formation-enabled jobs. Default is false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDashboardForJobRun(request)`

- **OnSuccess**: <code>[GetDashboardForJobRunResponse](src/models/get-dashboard-for-job-run-response.ts)</code>
- **OnError**: throws <code>[Operations.GetDashboardForJobRunError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDashboardForJobRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDashboardForJobRunResponse, Operations.GetDashboardForJobRunError&gt;</code>, with `result.value` of type <code>[GetDashboardForJobRunResponse](src/models/get-dashboard-for-job-run-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getManagedEndpointSessionCredentials(request: Operations.GetManagedEndpointSessionCredentialsRequest, options?: RequestOptions): ApiPromise&lt;GetManagedEndpointSessionCredentialsResponse, Operations.GetManagedEndpointSessionCredentialsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generate a session token to connect to a managed endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getManagedEndpointSessionCredentials({
    endpointIdentifier: "some example string",
    virtualClusterIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetManagedEndpointSessionCredentialsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetManagedEndpointSessionCredentialsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getManagedEndpointSessionCredentials({
    endpointIdentifier: "some example string",
    virtualClusterIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetManagedEndpointSessionCredentialsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointIdentifier</code> | <code>string</code> | The ARN of the managed endpoint for which the request is submitted. |
| <code>virtualClusterIdentifier</code> | <code>string</code> | The ARN of the Virtual Cluster which the Managed Endpoint belongs to. |
| <code>body?</code> | <code>[VirtualclustersEndpointsCredentialsRequest](src/models/virtualclusters-endpoints-credentials-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getManagedEndpointSessionCredentials(request)`

- **OnSuccess**: <code>[GetManagedEndpointSessionCredentialsResponse](src/models/get-managed-endpoint-session-credentials-response.ts)</code>
- **OnError**: throws <code>[Operations.GetManagedEndpointSessionCredentialsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getManagedEndpointSessionCredentials(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetManagedEndpointSessionCredentialsResponse, Operations.GetManagedEndpointSessionCredentialsError&gt;</code>, with `result.value` of type <code>[GetManagedEndpointSessionCredentialsResponse](src/models/get-managed-endpoint-session-credentials-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOnClusterAppUiPresignedUrl(request: Operations.GetOnClusterAppUiPresignedUrlRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetOnClusterAppUiPresignedUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The presigned URL properties for the cluster's application user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getOnClusterAppUiPresignedUrl({
    xAmzTarget: XAmzTargetAmazonEmrOperationsApi.ElasticMapReduceGetOnClusterAppUiPresignedUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOnClusterAppUiPresignedUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOnClusterAppUiPresignedUrl({
    xAmzTarget: XAmzTargetAmazonEmrOperationsApi.ElasticMapReduceGetOnClusterAppUiPresignedUrl,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrOperationsApi](src/models/xamz-target-amazon-emr-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOnClusterAppUiPresignedUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetOnClusterAppUiPresignedUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOnClusterAppUiPresignedUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetOnClusterAppUiPresignedUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPersistentAppUiPresignedUrl(request: Operations.GetPersistentAppUiPresignedUrlRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPersistentAppUiPresignedUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The presigned URL properties for the cluster's application user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPersistentAppUiPresignedUrl({
    xAmzTarget: XAmzTargetGetPersistentAppUiPresignedUrl.ElasticMapReduceGetPersistentAppUiPresignedUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPersistentAppUiPresignedUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPersistentAppUiPresignedUrl({
    xAmzTarget: XAmzTargetGetPersistentAppUiPresignedUrl.ElasticMapReduceGetPersistentAppUiPresignedUrl,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPersistentAppUiPresignedUrl](src/models/xamz-target-get-persistent-app-ui-presigned-url.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPersistentAppUiPresignedUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPersistentAppUiPresignedUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPersistentAppUiPresignedUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPersistentAppUiPresignedUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceDashboard(request: Operations.GetResourceDashboardRequest, options?: RequestOptions): ApiPromise&lt;GetResourceDashboardResponse, Operations.GetResourceDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a URL that you can use to access the application UIs for a specified resource, such as a session. For resources in a running state, the application UI is a live user interface such as the Spark web UI. For terminated resources, the application UI is a persistent application user interface such as the Spark History Server. The URL is valid for one hour after you generate it. To access the application UI after that hour elapses, you must invoke the API again to generate a new URL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getResourceDashboard({
    applicationId: "some example string",
    resourceId: "some example string",
    resourceType: "some example string",
  });
  // TODO: Handle 'response' of type GetResourceDashboardResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetResourceDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getResourceDashboard({
    applicationId: "some example string",
    resourceId: "some example string",
    resourceType: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourceDashboardResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that the resource belongs to. |
| <code>resourceId</code> | <code>string</code> | The ID of the resource. |
| <code>resourceType</code> | <code>string</code> | The type of resource to access the dashboard for. Currently, only Session is supported. |
| <code>accessSystemProfileLogs?</code> | <code>boolean</code> | Allows access to system profile logs for Lake Formation-enabled sessions. Default is false. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getResourceDashboard(request)`

- **OnSuccess**: <code>[GetResourceDashboardResponse](src/models/get-resource-dashboard-response.ts)</code>
- **OnError**: throws <code>[Operations.GetResourceDashboardError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getResourceDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourceDashboardResponse, Operations.GetResourceDashboardError&gt;</code>, with `result.value` of type <code>[GetResourceDashboardResponse](src/models/get-resource-dashboard-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionEndpoint2(request: Operations.GetSessionEndpoint2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSessionEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Spark Connect endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a PySpark client to the session. Call this operation again when the token expires to obtain a new one.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSessionEndpoint2({
    xAmzTarget: XAmzTargetGetSessionEndpoint.ElasticMapReduceGetSessionEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionEndpoint2({ xAmzTarget: XAmzTargetGetSessionEndpoint.ElasticMapReduceGetSessionEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSessionEndpoint](src/models/xamz-target-get-session-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionEndpoint2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSessionEndpoint2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSessionEndpoint2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionEndpointAmazonEmrOperationsApi(request: Operations.GetSessionEndpointAmazonEmrOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;GetSessionEndpointResponse, Operations.GetSessionEndpointAmazonEmrOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the session endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a client to the session. Call this operation again when the authentication token expires to obtain a new token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSessionEndpointAmazonEmrOperationsApi({
    applicationId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionEndpointResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSessionEndpointAmazonEmrOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSessionEndpointAmazonEmrOperationsApi({
    applicationId: "some example string",
    sessionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionEndpointResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that the session belongs to. |
| <code>sessionId</code> | <code>string</code> | The ID of the session. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSessionEndpointAmazonEmrOperationsApi(request)`

- **OnSuccess**: <code>[GetSessionEndpointResponse](src/models/get-session-endpoint-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSessionEndpointAmazonEmrOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSessionEndpointAmazonEmrOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionEndpointResponse, Operations.GetSessionEndpointAmazonEmrOperationsApiError&gt;</code>, with `result.value` of type <code>[GetSessionEndpointResponse](src/models/get-session-endpoint-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBootstrapActions(request: Operations.ListBootstrapActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBootstrapActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides information about the bootstrap actions associated with a cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBootstrapActions({
    xAmzTarget: XAmzTargetListBootstrapActions.ElasticMapReduceListBootstrapActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBootstrapActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBootstrapActions({ xAmzTarget: XAmzTargetListBootstrapActions.ElasticMapReduceListBootstrapActions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBootstrapActions](src/models/xamz-target-list-bootstrap-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBootstrapActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBootstrapActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBootstrapActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBootstrapActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstances(request: Operations.ListInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides information for all active Amazon EC2 instances and Amazon EC2 instances terminated in the last 30 days, up to a maximum of 2,000. Amazon EC2 instances in any of the following states are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listInstances({
    xAmzTarget: XAmzTargetListInstances.ElasticMapReduceListInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listInstances({ xAmzTarget: XAmzTargetListInstances.ElasticMapReduceListInstances })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInstances](src/models/xamz-target-list-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listJobRunAttempts(request: Operations.ListJobRunAttemptsRequest, options?: RequestOptions): ApiPromise&lt;ListJobRunAttemptsResponse, Operations.ListJobRunAttemptsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all attempt of a job run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listJobRunAttempts({
    applicationId: "some example string",
    jobRunId: "some example string",
  });
  // TODO: Handle 'response' of type ListJobRunAttemptsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListJobRunAttemptsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listJobRunAttempts({ applicationId: "some example string", jobRunId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListJobRunAttemptsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application for which to list job runs. |
| <code>jobRunId</code> | <code>string</code> | The ID of the job run to list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of job run attempt results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of job run attempts to list. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listJobRunAttempts(request)`

- **OnSuccess**: <code>[ListJobRunAttemptsResponse](src/models/list-job-run-attempts-response.ts)</code>
- **OnError**: throws <code>[Operations.ListJobRunAttemptsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listJobRunAttempts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListJobRunAttemptsResponse, Operations.ListJobRunAttemptsError&gt;</code>, with `result.value` of type <code>[ListJobRunAttemptsResponse](src/models/list-job-run-attempts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listReleaseLabels(request: Operations.ListReleaseLabelsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListReleaseLabelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves release labels of Amazon EMR services in the Region where the API is called.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listReleaseLabels({
    xAmzTarget: XAmzTargetListReleaseLabels.ElasticMapReduceListReleaseLabels,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListReleaseLabelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listReleaseLabels({ xAmzTarget: XAmzTargetListReleaseLabels.ElasticMapReduceListReleaseLabels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListReleaseLabels](src/models/xamz-target-list-release-labels.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listReleaseLabels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListReleaseLabelsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listReleaseLabels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListReleaseLabelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSupportedInstanceTypes(request: Operations.ListSupportedInstanceTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListSupportedInstanceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of the instance types that Amazon EMR supports. You can filter the list by Amazon Web Services Region and Amazon EMR release.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listSupportedInstanceTypes({
    xAmzTarget: XAmzTargetListSupportedInstanceTypes.ElasticMapReduceListSupportedInstanceTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSupportedInstanceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSupportedInstanceTypes({
    xAmzTarget: XAmzTargetListSupportedInstanceTypes.ElasticMapReduceListSupportedInstanceTypes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSupportedInstanceTypes](src/models/xamz-target-list-supported-instance-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSupportedInstanceTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListSupportedInstanceTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSupportedInstanceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListSupportedInstanceTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAutoScalingPolicy(request: Operations.PutAutoScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates Amazon EC2 instances in response to the value of a CloudWatch metric.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putAutoScalingPolicy({
    xAmzTarget: XAmzTargetPutAutoScalingPolicy.ElasticMapReducePutAutoScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putAutoScalingPolicy({ xAmzTarget: XAmzTargetPutAutoScalingPolicy.ElasticMapReducePutAutoScalingPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAutoScalingPolicy](src/models/xamz-target-put-auto-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAutoScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.putAutoScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putBlockPublicAccessConfiguration(request: Operations.PutBlockPublicAccessConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutBlockPublicAccessConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see Configure Block Public Access for Amazon EMR in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putBlockPublicAccessConfiguration({
    xAmzTarget: XAmzTargetPutBlockPublicAccessConfiguration.ElasticMapReducePutBlockPublicAccessConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutBlockPublicAccessConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putBlockPublicAccessConfiguration({
    xAmzTarget: XAmzTargetPutBlockPublicAccessConfiguration.ElasticMapReducePutBlockPublicAccessConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutBlockPublicAccessConfiguration](src/models/xamz-target-put-block-public-access-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putBlockPublicAccessConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutBlockPublicAccessConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putBlockPublicAccessConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutBlockPublicAccessConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAutoScalingPolicy(request: Operations.RemoveAutoScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an automatic scaling policy from a specified instance group within an Amazon EMR cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeAutoScalingPolicy({
    xAmzTarget: XAmzTargetRemoveAutoScalingPolicy.ElasticMapReduceRemoveAutoScalingPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeAutoScalingPolicy({
    xAmzTarget: XAmzTargetRemoveAutoScalingPolicy.ElasticMapReduceRemoveAutoScalingPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveAutoScalingPolicy](src/models/xamz-target-remove-auto-scaling-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeAutoScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.removeAutoScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags(request: Operations.RemoveTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. The following example removes the stack tag with value Prod from a cluster:

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeTags({ xAmzTarget: XAmzTargetRemoveTags.ElasticMapReduceRemoveTags });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeTags({ xAmzTarget: XAmzTargetRemoveTags.ElasticMapReduceRemoveTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTags](src/models/xamz-target-remove-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>runJobFlow2(request: Operations.RunJobFlow2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RunJobFlow2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps specified. After the steps complete, the cluster stops and the HDFS partition is lost. To prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If the JobFlowInstancesConfig KeepJobFlowAliveWhenNoSteps parameter is set to TRUE, the cluster transitions to the WAITING state rather than shutting down after the steps have completed. For additional protection, you can set the JobFlowInstancesConfig TerminationProtected parameter to TRUE to lock the cluster and prevent it from being terminated by API call, user intervention, or in the event of a job flow error. A maximum of 256 steps are allowed in each job flow. If your cluster is long-running (such as a Hive data warehouse) or complex, you may require more than 256 steps to process your data. You can bypass the 256-step limitation in various ways, including using the SSH shell to connect to the master node and submitting queries directly to the software running on the master node, such as Hive and Hadoop. For long-running clusters, we recommend that you periodically store your results. The instance fleets co

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.runJobFlow2({ xAmzTarget: XAmzTargetRunJobFlow.ElasticMapReduceRunJobFlow });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RunJobFlow2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .runJobFlow2({ xAmzTarget: XAmzTargetRunJobFlow.ElasticMapReduceRunJobFlow })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRunJobFlow](src/models/xamz-target-run-job-flow.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.runJobFlow2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RunJobFlow2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.runJobFlow2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RunJobFlow2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setKeepJobFlowAliveWhenNoSteps(request: Operations.SetKeepJobFlowAliveWhenNoStepsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetKeepJobFlowAliveWhenNoStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can use the SetKeepJobFlowAliveWhenNoSteps to configure a cluster (job flow) to terminate after the step execution, i.e., all your steps are executed. If you want a transient cluster that shuts down after the last of the current executing steps are completed, you can configure SetKeepJobFlowAliveWhenNoSteps to false. If you want a long running cluster, configure SetKeepJobFlowAliveWhenNoSteps to true. For more information, see Managing Cluster Termination in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setKeepJobFlowAliveWhenNoSteps({
    xAmzTarget: XAmzTargetSetKeepJobFlowAliveWhenNoSteps.ElasticMapReduceSetKeepJobFlowAliveWhenNoSteps,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetKeepJobFlowAliveWhenNoStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setKeepJobFlowAliveWhenNoSteps({
    xAmzTarget: XAmzTargetSetKeepJobFlowAliveWhenNoSteps.ElasticMapReduceSetKeepJobFlowAliveWhenNoSteps,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetKeepJobFlowAliveWhenNoSteps](src/models/xamz-target-set-keep-job-flow-alive-when-no-steps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setKeepJobFlowAliveWhenNoSteps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetKeepJobFlowAliveWhenNoStepsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setKeepJobFlowAliveWhenNoSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetKeepJobFlowAliveWhenNoStepsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setTerminationProtection(request: Operations.SetTerminationProtectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetTerminationProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

SetTerminationProtection locks a cluster (job flow) so the Amazon EC2 instances in the cluster cannot be terminated by user intervention, an API call, or in the event of a job-flow error. The cluster still terminates upon successful completion of the job flow. Calling SetTerminationProtection on a cluster is similar to calling the Amazon EC2 DisableAPITermination API on all Amazon EC2 instances in a cluster. SetTerminationProtection is used to prevent accidental termination of a cluster and to ensure that in the event of an error, the instances persist so that you can recover any data stored in their ephemeral instance storage. To terminate a cluster that has been locked by setting SetTerminationProtection to true, you must first unlock the job flow by a subsequent call to SetTerminationProtection in which you set the value to false. For more information, see Managing Cluster Termination in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setTerminationProtection({
    xAmzTarget: XAmzTargetSetTerminationProtection.ElasticMapReduceSetTerminationProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetTerminationProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setTerminationProtection({
    xAmzTarget: XAmzTargetSetTerminationProtection.ElasticMapReduceSetTerminationProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetTerminationProtection](src/models/xamz-target-set-termination-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setTerminationProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetTerminationProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setTerminationProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetTerminationProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setUnhealthyNodeReplacement(request: Operations.SetUnhealthyNodeReplacementRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetUnhealthyNodeReplacementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specify whether to enable unhealthy node replacement, which lets Amazon EMR gracefully replace core nodes on a cluster if any nodes become unhealthy. For example, a node becomes unhealthy if disk usage is above 90%. If unhealthy node replacement is on and TerminationProtected are off, Amazon EMR immediately terminates the unhealthy core nodes. To use unhealthy node replacement and retain unhealthy core nodes, use to turn on termination protection. In such cases, Amazon EMR adds the unhealthy nodes to a denylist, reducing job interruptions and failures. If unhealthy node replacement is on, Amazon EMR notifies YARN and other applications on the cluster to stop scheduling tasks with these nodes, moves the data, and then terminates the nodes. For more information, see graceful node replacement in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setUnhealthyNodeReplacement({
    xAmzTarget: XAmzTargetSetUnhealthyNodeReplacement.ElasticMapReduceSetUnhealthyNodeReplacement,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetUnhealthyNodeReplacementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setUnhealthyNodeReplacement({
    xAmzTarget: XAmzTargetSetUnhealthyNodeReplacement.ElasticMapReduceSetUnhealthyNodeReplacement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetUnhealthyNodeReplacement](src/models/xamz-target-set-unhealthy-node-replacement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setUnhealthyNodeReplacement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetUnhealthyNodeReplacementError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setUnhealthyNodeReplacement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetUnhealthyNodeReplacementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setVisibleToAllUsers(request: Operations.SetVisibleToAllUsersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetVisibleToAllUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all users in your account. To restrict cluster access using an IAM policy, see Identity and Access Management for Amazon EMR. Sets the Cluster$VisibleToAllUsers value for an Amazon EMR cluster. When true, IAM principals in the Amazon Web Services account can perform Amazon EMR cluster actions that their IAM policies allow. When false, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform Amazon EMR actions on the cluster, regardless of IAM permissions policies attached to other IAM principals. This action works on running clusters. When you create a cluster, use the RunJobFlowInput$VisibleToAllUsers parameter. For more information, see Understanding the Amazon EMR Cluster VisibleToAllUsers Setting in the Amazon EMR Management Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setVisibleToAllUsers({
    xAmzTarget: XAmzTargetSetVisibleToAllUsers.ElasticMapReduceSetVisibleToAllUsers,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetVisibleToAllUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setVisibleToAllUsers({ xAmzTarget: XAmzTargetSetVisibleToAllUsers.ElasticMapReduceSetVisibleToAllUsers })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetVisibleToAllUsers](src/models/xamz-target-set-visible-to-all-users.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setVisibleToAllUsers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetVisibleToAllUsersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setVisibleToAllUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetVisibleToAllUsersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startApplication(request: Operations.StartApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StartApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a specified application and initializes initial capacity if configured.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application to start. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StartApplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StartApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopApplication(request: Operations.StopApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StopApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a specified application and releases initial capacity if configured. All scheduled and running jobs must be completed or cancelled before stopping an application.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopApplication({ applicationId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopApplication({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application to stop. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StopApplicationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StopApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateJobFlows(request: Operations.TerminateJobFlowsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TerminateJobFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the Amazon EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created. The maximum number of clusters allowed is 10. The call to TerminateJobFlows is asynchronous. Depending on the configuration of the cluster, it may take up to 1-5 minutes for the cluster to completely terminate and release allocated resources, such as Amazon EC2 instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.terminateJobFlows({
    xAmzTarget: XAmzTargetTerminateJobFlows.ElasticMapReduceTerminateJobFlows,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TerminateJobFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .terminateJobFlows({ xAmzTarget: XAmzTargetTerminateJobFlows.ElasticMapReduceTerminateJobFlows })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTerminateJobFlows](src/models/xamz-target-terminate-job-flows.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.terminateJobFlows(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TerminateJobFlowsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.terminateJobFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TerminateJobFlowsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateSession(request: Operations.TerminateSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TerminateSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Terminates an active session. After you call this operation, the session enters the TERMINATING state and then transitions to TERMINATED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.terminateSession({
    xAmzTarget: XAmzTargetTerminateSession.ElasticMapReduceTerminateSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TerminateSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .terminateSession({ xAmzTarget: XAmzTargetTerminateSession.ElasticMapReduceTerminateSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTerminateSession](src/models/xamz-target-terminate-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.terminateSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TerminateSessionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.terminateSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TerminateSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SecurityConfigurationApi

> Source: [SecurityConfigurationApi](src/resources/security-configuration-api.ts)

<details>
<summary><code>createSecurityConfiguration(request: SecurityConfigurationApi.CreateSecurityConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfigurationApi.CreateSecurityConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a security configuration, which is stored in the service and can be specified when a cluster is created.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfigurationApi.createSecurityConfiguration({
    xAmzTarget: XAmzTargetAmazonEmrSecurityConfigurationApi.ElasticMapReduceCreateSecurityConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.CreateSecurityConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .createSecurityConfiguration({
    xAmzTarget: XAmzTargetAmazonEmrSecurityConfigurationApi.ElasticMapReduceCreateSecurityConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrSecurityConfigurationApi](src/models/xamz-target-amazon-emr-security-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.createSecurityConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfigurationApi.CreateSecurityConfigurationError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.createSecurityConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfigurationApi.CreateSecurityConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSecurityConfigurationAmazonEmrSecurityConfigurationApi(request?: SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise&lt;CreateSecurityConfigurationResponse, SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.securityConfigurationApi.createSecurityConfigurationAmazonEmrSecurityConfigurationApi();
  // TODO: Handle 'response' of type CreateSecurityConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .createSecurityConfigurationAmazonEmrSecurityConfigurationApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSecurityConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SecurityconfigurationsRequest](src/models/securityconfigurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.createSecurityConfigurationAmazonEmrSecurityConfigurationApi(request)`

- **OnSuccess**: <code>[CreateSecurityConfigurationResponse](src/models/create-security-configuration-response.ts)</code>
- **OnError**: throws <code>[SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.createSecurityConfigurationAmazonEmrSecurityConfigurationApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSecurityConfigurationResponse, SecurityConfigurationApi.CreateSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code>, with `result.value` of type <code>[CreateSecurityConfigurationResponse](src/models/create-security-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSecurityConfiguration(request: SecurityConfigurationApi.DeleteSecurityConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfigurationApi.DeleteSecurityConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a security configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfigurationApi.deleteSecurityConfiguration({
    xAmzTarget: XAmzTargetDeleteSecurityConfiguration.ElasticMapReduceDeleteSecurityConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.DeleteSecurityConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .deleteSecurityConfiguration({
    xAmzTarget: XAmzTargetDeleteSecurityConfiguration.ElasticMapReduceDeleteSecurityConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSecurityConfiguration](src/models/xamz-target-delete-security-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.deleteSecurityConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfigurationApi.DeleteSecurityConfigurationError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.deleteSecurityConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfigurationApi.DeleteSecurityConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi(request: SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise&lt;DeleteSecurityConfigurationResponse, SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a security configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.securityConfigurationApi.deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi({
      id: "some example string",
    });
  // TODO: Handle 'response' of type DeleteSecurityConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteSecurityConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the security configuration to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi(request)`

- **OnSuccess**: <code>[DeleteSecurityConfigurationResponse](src/models/delete-security-configuration-response.ts)</code>
- **OnError**: throws <code>[SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.deleteSecurityConfigurationAmazonEmrSecurityConfigurationApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteSecurityConfigurationResponse, SecurityConfigurationApi.DeleteSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code>, with `result.value` of type <code>[DeleteSecurityConfigurationResponse](src/models/delete-security-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSecurityConfiguration(request: SecurityConfigurationApi.DescribeSecurityConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfigurationApi.DescribeSecurityConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details of a security configuration by returning the configuration JSON.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfigurationApi.describeSecurityConfiguration({
    xAmzTarget: XAmzTargetDescribeSecurityConfiguration.ElasticMapReduceDescribeSecurityConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.DescribeSecurityConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .describeSecurityConfiguration({
    xAmzTarget: XAmzTargetDescribeSecurityConfiguration.ElasticMapReduceDescribeSecurityConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSecurityConfiguration](src/models/xamz-target-describe-security-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.describeSecurityConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfigurationApi.DescribeSecurityConfigurationError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.describeSecurityConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfigurationApi.DescribeSecurityConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSecurityConfigurationAmazonEmrSecurityConfigurationApi(request: SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise&lt;DescribeSecurityConfigurationResponse, SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a specified security configuration. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.securityConfigurationApi.describeSecurityConfigurationAmazonEmrSecurityConfigurationApi({
      id: "some example string",
    });
  // TODO: Handle 'response' of type DescribeSecurityConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .describeSecurityConfigurationAmazonEmrSecurityConfigurationApi({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSecurityConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the security configuration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.describeSecurityConfigurationAmazonEmrSecurityConfigurationApi(request)`

- **OnSuccess**: <code>[DescribeSecurityConfigurationResponse](src/models/describe-security-configuration-response.ts)</code>
- **OnError**: throws <code>[SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.describeSecurityConfigurationAmazonEmrSecurityConfigurationApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSecurityConfigurationResponse, SecurityConfigurationApi.DescribeSecurityConfigurationAmazonEmrSecurityConfigurationApiError&gt;</code>, with `result.value` of type <code>[DescribeSecurityConfigurationResponse](src/models/describe-security-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSecurityConfigurations(request: SecurityConfigurationApi.ListSecurityConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, SecurityConfigurationApi.ListSecurityConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.securityConfigurationApi.listSecurityConfigurations({
    xAmzTarget: XAmzTargetListSecurityConfigurations.ElasticMapReduceListSecurityConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.ListSecurityConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .listSecurityConfigurations({
    xAmzTarget: XAmzTargetListSecurityConfigurations.ElasticMapReduceListSecurityConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSecurityConfigurations](src/models/xamz-target-list-security-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.listSecurityConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SecurityConfigurationApi.ListSecurityConfigurationsError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.listSecurityConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SecurityConfigurationApi.ListSecurityConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSecurityConfigurationsAmazonEmrSecurityConfigurationApi(request?: SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiRequest, options?: RequestOptions): ApiPromise&lt;ListSecurityConfigurationsResponse, SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists security configurations based on a set of parameters. Security configurations in Amazon EMR on EKS are templates for different security setups. You can use security configurations to configure the Lake Formation integration setup. You can also create a security configuration to re-use a security setup each time you create a virtual cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.securityConfigurationApi.listSecurityConfigurationsAmazonEmrSecurityConfigurationApi();
  // TODO: Handle 'response' of type ListSecurityConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.securityConfigurationApi
  .listSecurityConfigurationsAmazonEmrSecurityConfigurationApi()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSecurityConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | The date and time after which the security configuration was created. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | The date and time before which the security configuration was created. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of security configurations the operation can list. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of security configurations to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.securityConfigurationApi.listSecurityConfigurationsAmazonEmrSecurityConfigurationApi(request)`

- **OnSuccess**: <code>[ListSecurityConfigurationsResponse](src/models/list-security-configurations-response.ts)</code>
- **OnError**: throws <code>[SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError](src/resources/security-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.securityConfigurationApi.listSecurityConfigurationsAmazonEmrSecurityConfigurationApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSecurityConfigurationsResponse, SecurityConfigurationApi.ListSecurityConfigurationsAmazonEmrSecurityConfigurationApiError&gt;</code>, with `result.value` of type <code>[ListSecurityConfigurationsResponse](src/models/list-security-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SessionApi

> Source: [SessionApi](src/resources/session-api.ts)

<details>
<summary><code>getSession(request: SessionApi.GetSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, SessionApi.GetSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sessionApi.getSession({
    xAmzTarget: XAmzTargetAmazonEmrSessionApi.ElasticMapReduceGetSession,
  });
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.GetSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .getSession({ xAmzTarget: XAmzTargetAmazonEmrSessionApi.ElasticMapReduceGetSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrSessionApi](src/models/xamz-target-amazon-emr-session-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.getSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SessionApi.GetSessionError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.getSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SessionApi.GetSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSessionAmazonEmrSessionApi(request: SessionApi.GetSessionAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise&lt;GetSessionResponse, SessionApi.GetSessionAmazonEmrSessionApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessionApi.getSessionAmazonEmrSessionApi({
    applicationId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.GetSessionAmazonEmrSessionApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .getSessionAmazonEmrSessionApi({ applicationId: "some example string", sessionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that the session belongs to. |
| <code>sessionId</code> | <code>string</code> | The ID of the session. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.getSessionAmazonEmrSessionApi(request)`

- **OnSuccess**: <code>[GetSessionResponse](src/models/get-session-response.ts)</code>
- **OnError**: throws <code>[SessionApi.GetSessionAmazonEmrSessionApiError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.getSessionAmazonEmrSessionApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSessionResponse, SessionApi.GetSessionAmazonEmrSessionApiError&gt;</code>, with `result.value` of type <code>[GetSessionResponse](src/models/get-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessions(request: SessionApi.ListSessionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, SessionApi.ListSessionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the sessions on a cluster. You can filter the results by session state. Newer sessions are returned first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sessionApi.listSessions({ xAmzTarget: XAmzTargetListSessions.ElasticMapReduceListSessions });
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.ListSessionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .listSessions({ xAmzTarget: XAmzTargetListSessions.ElasticMapReduceListSessions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSessions](src/models/xamz-target-list-sessions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.listSessions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SessionApi.ListSessionsError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.listSessions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SessionApi.ListSessionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSessionsAmazonEmrSessionApi(request: SessionApi.ListSessionsAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise&lt;ListSessionsResponse, SessionApi.ListSessionsAmazonEmrSessionApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists sessions for the specified application. You can filter sessions by state and creation time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessionApi.listSessionsAmazonEmrSessionApi({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type ListSessionsResponse
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.ListSessionsAmazonEmrSessionApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .listSessionsAmazonEmrSessionApi({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSessionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application to list sessions for. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of session results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of sessions to return in each page of results. |
| <code>states?</code> | <code>string[]</code> | An optional filter for session states. Note that if this filter contains multiple states, the resulting list will be grouped by the state. |
| <code>createdAtAfter?</code> | <code>Date</code> (date-time) | The lower bound of the option to filter by creation date and time. |
| <code>createdAtBefore?</code> | <code>Date</code> (date-time) | The upper bound of the option to filter by creation date and time. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.listSessionsAmazonEmrSessionApi(request)`

- **OnSuccess**: <code>[ListSessionsResponse](src/models/list-sessions-response.ts)</code>
- **OnError**: throws <code>[SessionApi.ListSessionsAmazonEmrSessionApiError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.listSessionsAmazonEmrSessionApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSessionsResponse, SessionApi.ListSessionsAmazonEmrSessionApiError&gt;</code>, with `result.value` of type <code>[ListSessionsResponse](src/models/list-sessions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSession(request: SessionApi.StartSessionRequest, options?: RequestOptions): ApiPromise&lt;undefined, SessionApi.StartSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and starts a new Spark Connect session on the specified cluster. The cluster must be in the RUNNING or WAITING state and have sessions enabled. This operation is supported in Amazon EMR Spark 8.0.0 and later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sessionApi.startSession({ xAmzTarget: XAmzTargetStartSession.ElasticMapReduceStartSession });
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.StartSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .startSession({ xAmzTarget: XAmzTargetStartSession.ElasticMapReduceStartSession })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartSession](src/models/xamz-target-start-session.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.startSession(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SessionApi.StartSessionError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.startSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SessionApi.StartSessionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSessionAmazonEmrSessionApi(request: SessionApi.StartSessionAmazonEmrSessionApiRequest, options?: RequestOptions): ApiPromise&lt;StartSessionResponse, SessionApi.StartSessionAmazonEmrSessionApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and starts a new session on the specified application. The application must be in the STARTED state or have AutoStart enabled, and have interactive sessions enabled. This operation is supported for EMR release 7.13.0 and later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessionApi.startSessionAmazonEmrSessionApi({
    applicationId: "some example string",
  });
  // TODO: Handle 'response' of type StartSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.StartSessionAmazonEmrSessionApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .startSessionAmazonEmrSessionApi({ applicationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application on which to start the session. |
| <code>body?</code> | <code>[ApplicationsSessionsRequest](src/models/applications-sessions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.startSessionAmazonEmrSessionApi(request)`

- **OnSuccess**: <code>[StartSessionResponse](src/models/start-session-response.ts)</code>
- **OnError**: throws <code>[SessionApi.StartSessionAmazonEmrSessionApiError](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.startSessionAmazonEmrSessionApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartSessionResponse, SessionApi.StartSessionAmazonEmrSessionApiError&gt;</code>, with `result.value` of type <code>[StartSessionResponse](src/models/start-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateSession2(request: SessionApi.TerminateSession2Request, options?: RequestOptions): ApiPromise&lt;TerminateSessionResponse, SessionApi.TerminateSession2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Terminates the specified session. After you terminate a session, it enters the TERMINATING state and then the TERMINATED state. You can still access the Spark History Server for a terminated session through the GetResourceDashboard operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sessionApi.terminateSession2({
    applicationId: "some example string",
    sessionId: "some example string",
  });
  // TODO: Handle 'response' of type TerminateSessionResponse
} catch (err) {
  // TODO: Handle 'err' of type SessionApi.TerminateSession2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionApi
  .terminateSession2({ applicationId: "some example string", sessionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TerminateSessionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>applicationId</code> | <code>string</code> | The ID of the application that the session belongs to. |
| <code>sessionId</code> | <code>string</code> | The ID of the session to terminate. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionApi.terminateSession2(request)`

- **OnSuccess**: <code>[TerminateSessionResponse](src/models/terminate-session-response.ts)</code>
- **OnError**: throws <code>[SessionApi.TerminateSession2Error](src/resources/session-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionApi.terminateSession2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TerminateSessionResponse, SessionApi.TerminateSession2Error&gt;</code>, with `result.value` of type <code>[TerminateSessionResponse](src/models/terminate-session-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StepApi

> Source: [StepApi](src/resources/step-api.ts)

<details>
<summary><code>cancelSteps(request: StepApi.CancelStepsRequest, options?: RequestOptions): ApiPromise&lt;undefined, StepApi.CancelStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a step will be canceled, even if the request is successfully submitted. When you use Amazon EMR releases 5.28.0 and later, you can cancel steps that are in a PENDING or RUNNING state. In earlier versions of Amazon EMR, you can only cancel steps that are in a PENDING state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stepApi.cancelSteps({ xAmzTarget: XAmzTargetAmazonEmrStepApi.ElasticMapReduceCancelSteps });
} catch (err) {
  // TODO: Handle 'err' of type StepApi.CancelStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stepApi
  .cancelSteps({ xAmzTarget: XAmzTargetAmazonEmrStepApi.ElasticMapReduceCancelSteps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrStepApi](src/models/xamz-target-amazon-emr-step-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stepApi.cancelSteps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StepApi.CancelStepsError](src/resources/step-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stepApi.cancelSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StepApi.CancelStepsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStep(request: StepApi.DescribeStepRequest, options?: RequestOptions): ApiPromise&lt;undefined, StepApi.DescribeStepError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides more detail about the cluster step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stepApi.describeStep({ xAmzTarget: XAmzTargetDescribeStep.ElasticMapReduceDescribeStep });
} catch (err) {
  // TODO: Handle 'err' of type StepApi.DescribeStepError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stepApi
  .describeStep({ xAmzTarget: XAmzTargetDescribeStep.ElasticMapReduceDescribeStep })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeStep](src/models/xamz-target-describe-step.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stepApi.describeStep(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StepApi.DescribeStepError](src/resources/step-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stepApi.describeStep(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StepApi.DescribeStepError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSteps(request: StepApi.ListStepsRequest, options?: RequestOptions): ApiPromise&lt;undefined, StepApi.ListStepsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of steps for the cluster in reverse order unless you specify stepIds with the request or filter by StepStates. You can specify a maximum of 10 stepIDs. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a Marker, which is a pagination token that indicates the next set of steps to retrieve.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stepApi.listSteps({ xAmzTarget: XAmzTargetListSteps.ElasticMapReduceListSteps });
} catch (err) {
  // TODO: Handle 'err' of type StepApi.ListStepsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stepApi
  .listSteps({ xAmzTarget: XAmzTargetListSteps.ElasticMapReduceListSteps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSteps](src/models/xamz-target-list-steps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stepApi.listSteps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StepApi.ListStepsError](src/resources/step-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stepApi.listSteps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StepApi.ListStepsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StudioApi

> Source: [StudioApi](src/resources/studio-api.ts)

<details>
<summary><code>createStudio(request: StudioApi.CreateStudioRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioApi.CreateStudioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon EMR Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioApi.createStudio({
    xAmzTarget: XAmzTargetAmazonEmrStudioApi.ElasticMapReduceCreateStudio,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioApi.CreateStudioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioApi
  .createStudio({ xAmzTarget: XAmzTargetAmazonEmrStudioApi.ElasticMapReduceCreateStudio })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrStudioApi](src/models/xamz-target-amazon-emr-studio-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioApi.createStudio(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioApi.CreateStudioError](src/resources/studio-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioApi.createStudio(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioApi.CreateStudioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStudio(request: StudioApi.DeleteStudioRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioApi.DeleteStudioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes an Amazon EMR Studio from the Studio metadata store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioApi.deleteStudio({ xAmzTarget: XAmzTargetDeleteStudio.ElasticMapReduceDeleteStudio });
} catch (err) {
  // TODO: Handle 'err' of type StudioApi.DeleteStudioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioApi
  .deleteStudio({ xAmzTarget: XAmzTargetDeleteStudio.ElasticMapReduceDeleteStudio })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteStudio](src/models/xamz-target-delete-studio.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioApi.deleteStudio(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioApi.DeleteStudioError](src/resources/studio-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioApi.deleteStudio(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioApi.DeleteStudioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStudio(request: StudioApi.DescribeStudioRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioApi.DescribeStudioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioApi.describeStudio({
    xAmzTarget: XAmzTargetDescribeStudio.ElasticMapReduceDescribeStudio,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioApi.DescribeStudioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioApi
  .describeStudio({ xAmzTarget: XAmzTargetDescribeStudio.ElasticMapReduceDescribeStudio })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeStudio](src/models/xamz-target-describe-studio.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioApi.describeStudio(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioApi.DescribeStudioError](src/resources/studio-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioApi.describeStudio(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioApi.DescribeStudioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStudios(request: StudioApi.ListStudiosRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioApi.ListStudiosError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioApi.listStudios({ xAmzTarget: XAmzTargetListStudios.ElasticMapReduceListStudios });
} catch (err) {
  // TODO: Handle 'err' of type StudioApi.ListStudiosError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioApi
  .listStudios({ xAmzTarget: XAmzTargetListStudios.ElasticMapReduceListStudios })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStudios](src/models/xamz-target-list-studios.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioApi.listStudios(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioApi.ListStudiosError](src/resources/studio-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioApi.listStudios(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioApi.ListStudiosError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStudio(request: StudioApi.UpdateStudioRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioApi.UpdateStudioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioApi.updateStudio({ xAmzTarget: XAmzTargetUpdateStudio.ElasticMapReduceUpdateStudio });
} catch (err) {
  // TODO: Handle 'err' of type StudioApi.UpdateStudioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioApi
  .updateStudio({ xAmzTarget: XAmzTargetUpdateStudio.ElasticMapReduceUpdateStudio })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateStudio](src/models/xamz-target-update-studio.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioApi.updateStudio(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioApi.UpdateStudioError](src/resources/studio-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioApi.updateStudio(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioApi.UpdateStudioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StudioSessionMapping

> Source: [StudioSessionMapping](src/resources/studio-session-mapping.ts)

<details>
<summary><code>createStudioSessionMapping(request: StudioSessionMapping.CreateStudioSessionMappingRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioSessionMapping.CreateStudioSessionMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Maps a user or group to the Amazon EMR Studio specified by StudioId, and applies a session policy to refine Studio permissions for that user or group. Use CreateStudioSessionMapping to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see Assign a user or group to your EMR Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioSessionMapping.createStudioSessionMapping({
    xAmzTarget: XAmzTargetAmazonEmrStudioSessionMappingApi.ElasticMapReduceCreateStudioSessionMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioSessionMapping.CreateStudioSessionMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioSessionMapping
  .createStudioSessionMapping({
    xAmzTarget: XAmzTargetAmazonEmrStudioSessionMappingApi.ElasticMapReduceCreateStudioSessionMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonEmrStudioSessionMappingApi](src/models/xamz-target-amazon-emr-studio-session-mapping-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioSessionMapping.createStudioSessionMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioSessionMapping.CreateStudioSessionMappingError](src/resources/studio-session-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioSessionMapping.createStudioSessionMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioSessionMapping.CreateStudioSessionMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStudioSessionMapping(request: StudioSessionMapping.DeleteStudioSessionMappingRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioSessionMapping.DeleteStudioSessionMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a user or group from an Amazon EMR Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioSessionMapping.deleteStudioSessionMapping({
    xAmzTarget: XAmzTargetDeleteStudioSessionMapping.ElasticMapReduceDeleteStudioSessionMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioSessionMapping.DeleteStudioSessionMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioSessionMapping
  .deleteStudioSessionMapping({
    xAmzTarget: XAmzTargetDeleteStudioSessionMapping.ElasticMapReduceDeleteStudioSessionMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteStudioSessionMapping](src/models/xamz-target-delete-studio-session-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioSessionMapping.deleteStudioSessionMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioSessionMapping.DeleteStudioSessionMappingError](src/resources/studio-session-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioSessionMapping.deleteStudioSessionMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioSessionMapping.DeleteStudioSessionMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStudioSessionMapping(request: StudioSessionMapping.GetStudioSessionMappingRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioSessionMapping.GetStudioSessionMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioSessionMapping.getStudioSessionMapping({
    xAmzTarget: XAmzTargetGetStudioSessionMapping.ElasticMapReduceGetStudioSessionMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioSessionMapping.GetStudioSessionMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioSessionMapping
  .getStudioSessionMapping({
    xAmzTarget: XAmzTargetGetStudioSessionMapping.ElasticMapReduceGetStudioSessionMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStudioSessionMapping](src/models/xamz-target-get-studio-session-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioSessionMapping.getStudioSessionMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioSessionMapping.GetStudioSessionMappingError](src/resources/studio-session-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioSessionMapping.getStudioSessionMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioSessionMapping.GetStudioSessionMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStudioSessionMappings(request: StudioSessionMapping.ListStudioSessionMappingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioSessionMapping.ListStudioSessionMappingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all user or group session mappings for the Amazon EMR Studio specified by StudioId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioSessionMapping.listStudioSessionMappings({
    xAmzTarget: XAmzTargetListStudioSessionMappings.ElasticMapReduceListStudioSessionMappings,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioSessionMapping.ListStudioSessionMappingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioSessionMapping
  .listStudioSessionMappings({
    xAmzTarget: XAmzTargetListStudioSessionMappings.ElasticMapReduceListStudioSessionMappings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStudioSessionMappings](src/models/xamz-target-list-studio-session-mappings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioSessionMapping.listStudioSessionMappings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioSessionMapping.ListStudioSessionMappingsError](src/resources/studio-session-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioSessionMapping.listStudioSessionMappings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioSessionMapping.ListStudioSessionMappingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStudioSessionMapping(request: StudioSessionMapping.UpdateStudioSessionMappingRequest, options?: RequestOptions): ApiPromise&lt;undefined, StudioSessionMapping.UpdateStudioSessionMappingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the session policy attached to the user or group for the specified Amazon EMR Studio.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.studioSessionMapping.updateStudioSessionMapping({
    xAmzTarget: XAmzTargetUpdateStudioSessionMapping.ElasticMapReduceUpdateStudioSessionMapping,
  });
} catch (err) {
  // TODO: Handle 'err' of type StudioSessionMapping.UpdateStudioSessionMappingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.studioSessionMapping
  .updateStudioSessionMapping({
    xAmzTarget: XAmzTargetUpdateStudioSessionMapping.ElasticMapReduceUpdateStudioSessionMapping,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateStudioSessionMapping](src/models/xamz-target-update-studio-session-mapping.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.studioSessionMapping.updateStudioSessionMapping(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StudioSessionMapping.UpdateStudioSessionMappingError](src/resources/studio-session-mapping.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.studioSessionMapping.updateStudioSessionMapping(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StudioSessionMapping.UpdateStudioSessionMappingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>addTags2(request: Tags.AddTags2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.AddTags2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.addTags2({ xAmzTarget: XAmzTargetAddTags.ElasticMapReduceAddTags });
} catch (err) {
  // TODO: Handle 'err' of type Tags.AddTags2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .addTags2({ xAmzTarget: XAmzTargetAddTags.ElasticMapReduceAddTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddTags](src/models/xamz-target-add-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.addTags2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.AddTags2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.addTags2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.AddTags2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags assigned to the resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of tagged resources. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags2(request: Tags.RemoveTags2Request, options?: RequestOptions): ApiPromise&lt;undefined, Tags.RemoveTags2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see Tag Clusters. The following example removes the stack tag with value Prod from a cluster:

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.removeTags2({ xAmzTarget: XAmzTargetRemoveTags.ElasticMapReduceRemoveTags });
} catch (err) {
  // TODO: Handle 'err' of type Tags.RemoveTags2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .removeTags2({ xAmzTarget: XAmzTargetRemoveTags.ElasticMapReduceRemoveTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTags](src/models/xamz-target-remove-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.removeTags2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.RemoveTags2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.removeTags2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.RemoveTags2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of resources. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of resources. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys of the resources. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VirtualClusters

> Source: [VirtualClusters](src/resources/virtual-clusters.ts)

<details>
<summary><code>createVirtualCluster(request?: VirtualClusters.CreateVirtualClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateVirtualClusterResponse, VirtualClusters.CreateVirtualClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.virtualClusters.createVirtualCluster();
  // TODO: Handle 'response' of type CreateVirtualClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type VirtualClusters.CreateVirtualClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualClusters.createVirtualCluster().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateVirtualClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VirtualclustersRequest](src/models/virtualclusters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualClusters.createVirtualCluster(request)`

- **OnSuccess**: <code>[CreateVirtualClusterResponse](src/models/create-virtual-cluster-response.ts)</code>
- **OnError**: throws <code>[VirtualClusters.CreateVirtualClusterError](src/resources/virtual-clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualClusters.createVirtualCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateVirtualClusterResponse, VirtualClusters.CreateVirtualClusterError&gt;</code>, with `result.value` of type <code>[CreateVirtualClusterResponse](src/models/create-virtual-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVirtualCluster(request: VirtualClusters.DeleteVirtualClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteVirtualClusterResponse, VirtualClusters.DeleteVirtualClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.virtualClusters.deleteVirtualCluster({ id: "some example string" });
  // TODO: Handle 'response' of type DeleteVirtualClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type VirtualClusters.DeleteVirtualClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualClusters.deleteVirtualCluster({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteVirtualClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the virtual cluster that will be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualClusters.deleteVirtualCluster(request)`

- **OnSuccess**: <code>[DeleteVirtualClusterResponse](src/models/delete-virtual-cluster-response.ts)</code>
- **OnError**: throws <code>[VirtualClusters.DeleteVirtualClusterError](src/resources/virtual-clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualClusters.deleteVirtualCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteVirtualClusterResponse, VirtualClusters.DeleteVirtualClusterError&gt;</code>, with `result.value` of type <code>[DeleteVirtualClusterResponse](src/models/delete-virtual-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVirtualCluster(request: VirtualClusters.DescribeVirtualClusterRequest, options?: RequestOptions): ApiPromise&lt;DescribeVirtualClusterResponse, VirtualClusters.DescribeVirtualClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.virtualClusters.describeVirtualCluster({ id: "some example string" });
  // TODO: Handle 'response' of type DescribeVirtualClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type VirtualClusters.DescribeVirtualClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualClusters
  .describeVirtualCluster({ id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeVirtualClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the virtual cluster that will be described. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualClusters.describeVirtualCluster(request)`

- **OnSuccess**: <code>[DescribeVirtualClusterResponse](src/models/describe-virtual-cluster-response.ts)</code>
- **OnError**: throws <code>[VirtualClusters.DescribeVirtualClusterError](src/resources/virtual-clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualClusters.describeVirtualCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeVirtualClusterResponse, VirtualClusters.DescribeVirtualClusterError&gt;</code>, with `result.value` of type <code>[DescribeVirtualClusterResponse](src/models/describe-virtual-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVirtualClusters(request?: VirtualClusters.ListVirtualClustersRequest, options?: RequestOptions): ApiPromise&lt;ListVirtualClustersResponse, VirtualClusters.ListVirtualClustersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.virtualClusters.listVirtualClusters();
  // TODO: Handle 'response' of type ListVirtualClustersResponse
} catch (err) {
  // TODO: Handle 'err' of type VirtualClusters.ListVirtualClustersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualClusters.listVirtualClusters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListVirtualClustersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>containerProviderId?</code> | <code>string</code> | The container provider ID of the virtual cluster. |
| <code>containerProviderType?</code> | <code>[ContainerProviderType](src/models/container-provider-type.ts)</code> | The container provider type of the virtual cluster. Amazon EKS is the only supported type as of now. |
| <code>createdAfter?</code> | <code>Date</code> (date-time) | The date and time after which the virtual clusters are created. |
| <code>createdBefore?</code> | <code>Date</code> (date-time) | The date and time before which the virtual clusters are created. |
| <code>states?</code> | <code>[StateListVirtualClusters](src/models/state-list-virtual-clusters.ts)[]</code> | The states of the requested virtual clusters. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of virtual clusters that can be listed. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of virtual clusters to return. |
| <code>eksAccessEntryIntegrated?</code> | <code>boolean</code> | Optional Boolean that specifies whether the operation should return the virtual clusters that have the access entry integration enabled or disabled. If not specified, the operation returns all applicable virtual clusters. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualClusters.listVirtualClusters(request)`

- **OnSuccess**: <code>[ListVirtualClustersResponse](src/models/list-virtual-clusters-response.ts)</code>
- **OnError**: throws <code>[VirtualClusters.ListVirtualClustersError](src/resources/virtual-clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualClusters.listVirtualClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListVirtualClustersResponse, VirtualClusters.ListVirtualClustersError&gt;</code>, with `result.value` of type <code>[ListVirtualClustersResponse](src/models/list-virtual-clusters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateVirtualCluster(request: VirtualClusters.UpdateVirtualClusterRequest, options?: RequestOptions): ApiPromise&lt;UpdateVirtualClusterResponse, VirtualClusters.UpdateVirtualClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, update, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.virtualClusters.updateVirtualCluster({ id: "some example string" });
  // TODO: Handle 'response' of type UpdateVirtualClusterResponse
} catch (err) {
  // TODO: Handle 'err' of type VirtualClusters.UpdateVirtualClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.virtualClusters.updateVirtualCluster({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateVirtualClusterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The ID of the virtual cluster to update. |
| <code>body?</code> | <code>[VirtualclustersRequestUpdateVirtualCluster](src/models/virtualclusters-request-update-virtual-cluster.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.virtualClusters.updateVirtualCluster(request)`

- **OnSuccess**: <code>[UpdateVirtualClusterResponse](src/models/update-virtual-cluster-response.ts)</code>
- **OnError**: throws <code>[VirtualClusters.UpdateVirtualClusterError](src/resources/virtual-clusters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.virtualClusters.updateVirtualCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateVirtualClusterResponse, VirtualClusters.UpdateVirtualClusterError&gt;</code>, with `result.value` of type <code>[UpdateVirtualClusterResponse](src/models/update-virtual-cluster-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEmrError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

