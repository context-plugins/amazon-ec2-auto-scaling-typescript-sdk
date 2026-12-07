# Reference

> Source: [AmazonEc2AutoScalingClient](src/client.ts)

## AutoScalingGroupApi

> Source: [AutoScalingGroupApi](src/resources/auto-scaling-group-api.ts)

<details>
<summary><code>createAutoScalingGroup(request: AutoScalingGroupApi.CreateAutoScalingGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AutoScalingGroupApi.CreateAutoScalingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2. Creates an Auto Scaling group with the specified name and attributes. If you exceed your maximum limit of Auto Scaling groups, the call fails. To query this limit, call the DescribeAccountLimits API. For information about updating this limit, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. If you're new to Amazon EC2 Auto Scaling, see the introductory tutorials in Get started with Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. Every Auto Scaling group has three size properties (DesiredCapacity, MaxSize, and MinSize). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoScalingGroupApi.createAutoScalingGroup({
    body2: { autoScalingGroupName: "some example string", minSize: 1, maxSize: 1 },
  });
} catch (err) {
  // TODO: Handle 'err' of type AutoScalingGroupApi.CreateAutoScalingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoScalingGroupApi
  .createAutoScalingGroup({ body2: { autoScalingGroupName: "some example string", minSize: 1, maxSize: 1 } })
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
| <code>body2</code> | <code>[ActionCreateAutoScalingGroupRequest](src/models/action-create-auto-scaling-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoScalingGroupApi.createAutoScalingGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutoScalingGroupApi.CreateAutoScalingGroupError](src/resources/auto-scaling-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.autoScalingGroupApi.createAutoScalingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutoScalingGroupApi.CreateAutoScalingGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAutoScalingGroup(request: AutoScalingGroupApi.DeleteAutoScalingGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AutoScalingGroupApi.DeleteAutoScalingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Auto Scaling group. If the group has instances or scaling activities in progress, you must specify the option to force the deletion in order for it to succeed. The force delete operation will also terminate the EC2 instances. If the group has a warm pool, the force delete option also deletes the warm pool. To remove instances from the Auto Scaling group before deleting it, call the DetachInstances API with the list of instances and the option to decrement the desired capacity. This ensures that Amazon EC2 Auto Scaling does not launch replacement instances. To terminate all instances before deleting the Auto Scaling group, call the UpdateAutoScalingGroup API and set the minimum size and desired capacity of the Auto Scaling group to zero. If the group has scaling policies, deleting the group deletes the policies, the underlying alarm actions, and any alarm that no longer has an associated action. For more information, see Delete your Auto Scaling infrastructure in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoScalingGroupApi.deleteAutoScalingGroup({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type AutoScalingGroupApi.DeleteAutoScalingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoScalingGroupApi
  .deleteAutoScalingGroup({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDeleteAutoScalingGroupRequest](src/models/action-delete-auto-scaling-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoScalingGroupApi.deleteAutoScalingGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutoScalingGroupApi.DeleteAutoScalingGroupError](src/resources/auto-scaling-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.autoScalingGroupApi.deleteAutoScalingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutoScalingGroupApi.DeleteAutoScalingGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAutoScalingGroups(request: AutoScalingGroupApi.DescribeAutoScalingGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AutoScalingGroupApi.DescribeAutoScalingGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the Auto Scaling groups in the account and Region. If you specify Auto Scaling group names, the output includes information for only the specified Auto Scaling groups. If you specify filters, the output includes information for only those Auto Scaling groups that meet the filter criteria. If you do not specify group names or filters, the output includes information for all Auto Scaling groups. This operation also returns information about instances in Auto Scaling groups. To retrieve information about the instances in a warm pool, you must call the DescribeWarmPool API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoScalingGroupApi.describeAutoScalingGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type AutoScalingGroupApi.DescribeAutoScalingGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoScalingGroupApi.describeAutoScalingGroups({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAutoScalingGroupsRequest](src/models/action-describe-auto-scaling-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoScalingGroupApi.describeAutoScalingGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutoScalingGroupApi.DescribeAutoScalingGroupsError](src/resources/auto-scaling-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.autoScalingGroupApi.describeAutoScalingGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutoScalingGroupApi.DescribeAutoScalingGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAutoScalingGroup(request: AutoScalingGroupApi.UpdateAutoScalingGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AutoScalingGroupApi.UpdateAutoScalingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

We strongly recommend that all Auto Scaling groups use launch templates to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2. Updates the configuration for the specified Auto Scaling group. To update an Auto Scaling group, specify the name of the group and the property that you want to change. Any properties that you don't specify are not changed by this update request. The new settings take effect on any scaling activities after this call returns. If you associate a new launch configuration or template with an Auto Scaling group, all new instances will get the updated configuration. Existing instances continue to run with the configuration that they were originally launched with. When you update a group to specify a mixed instances policy instead of a launch configuration or template, existing instances may be replaced to match the new purchasing options that you specified in the policy. For example, if the group currently has 100% On-Demand capacity and the policy specifies 50% Spot capacity, this means that half of your instances will be gradually terminated and relaunched as Spot Instances. When replacing instances, Amazon EC2 Auto Scaling launches new instan

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.autoScalingGroupApi.updateAutoScalingGroup({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type AutoScalingGroupApi.UpdateAutoScalingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.autoScalingGroupApi
  .updateAutoScalingGroup({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionUpdateAutoScalingGroupRequest](src/models/action-update-auto-scaling-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.autoScalingGroupApi.updateAutoScalingGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AutoScalingGroupApi.UpdateAutoScalingGroupError](src/resources/auto-scaling-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.autoScalingGroupApi.updateAutoScalingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AutoScalingGroupApi.UpdateAutoScalingGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LaunchConfigurationApi

> Source: [LaunchConfigurationApi](src/resources/launch-configuration-api.ts)

<details>
<summary><code>createLaunchConfiguration(request: LaunchConfigurationApi.CreateLaunchConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, LaunchConfigurationApi.CreateLaunchConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a launch configuration. If you exceed your maximum limit of launch configurations, the call fails. To query this limit, call the DescribeAccountLimits API. For information about updating this limit, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. For more information, see Launch configurations in the Amazon EC2 Auto Scaling User Guide. Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group using either a launch template or a launch configuration. We strongly recommend that you do not use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling or Amazon EC2. For information about using launch templates, see Launch templates in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.launchConfigurationApi.createLaunchConfiguration({
    body2: { launchConfigurationName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LaunchConfigurationApi.CreateLaunchConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launchConfigurationApi
  .createLaunchConfiguration({ body2: { launchConfigurationName: "some example string" } })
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
| <code>body2</code> | <code>[ActionCreateLaunchConfigurationRequest](src/models/action-create-launch-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launchConfigurationApi.createLaunchConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LaunchConfigurationApi.CreateLaunchConfigurationError](src/resources/launch-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launchConfigurationApi.createLaunchConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LaunchConfigurationApi.CreateLaunchConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLaunchConfiguration(request: LaunchConfigurationApi.DeleteLaunchConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, LaunchConfigurationApi.DeleteLaunchConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified launch configuration. The launch configuration must not be attached to an Auto Scaling group. When this call completes, the launch configuration is no longer available for use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.launchConfigurationApi.deleteLaunchConfiguration({
    body2: { launchConfigurationName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LaunchConfigurationApi.DeleteLaunchConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launchConfigurationApi
  .deleteLaunchConfiguration({ body2: { launchConfigurationName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDeleteLaunchConfigurationRequest](src/models/action-delete-launch-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launchConfigurationApi.deleteLaunchConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LaunchConfigurationApi.DeleteLaunchConfigurationError](src/resources/launch-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launchConfigurationApi.deleteLaunchConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LaunchConfigurationApi.DeleteLaunchConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLaunchConfigurations(request: LaunchConfigurationApi.DescribeLaunchConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LaunchConfigurationApi.DescribeLaunchConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the launch configurations in the account and Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.launchConfigurationApi.describeLaunchConfigurations({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LaunchConfigurationApi.DescribeLaunchConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.launchConfigurationApi.describeLaunchConfigurations({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeLaunchConfigurationsRequest](src/models/action-describe-launch-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.launchConfigurationApi.describeLaunchConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LaunchConfigurationApi.DescribeLaunchConfigurationsError](src/resources/launch-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.launchConfigurationApi.describeLaunchConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LaunchConfigurationApi.DescribeLaunchConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LifecycleHookApi

> Source: [LifecycleHookApi](src/resources/lifecycle-hook-api.ts)

<details>
<summary><code>deleteLifecycleHook(request: LifecycleHookApi.DeleteLifecycleHookRequest, options?: RequestOptions): ApiPromise&lt;undefined, LifecycleHookApi.DeleteLifecycleHookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified lifecycle hook. If there are any outstanding lifecycle actions, they are completed first (ABANDON for launching instances, CONTINUE for terminating instances).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecycleHookApi.deleteLifecycleHook({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecycleHookApi.DeleteLifecycleHookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecycleHookApi
  .deleteLifecycleHook({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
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
| <code>body2</code> | <code>[ActionDeleteLifecycleHookRequest](src/models/action-delete-lifecycle-hook-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecycleHookApi.deleteLifecycleHook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecycleHookApi.DeleteLifecycleHookError](src/resources/lifecycle-hook-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecycleHookApi.deleteLifecycleHook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecycleHookApi.DeleteLifecycleHookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLifecycleHooks(request: LifecycleHookApi.DescribeLifecycleHooksRequest, options?: RequestOptions): ApiPromise&lt;undefined, LifecycleHookApi.DescribeLifecycleHooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the lifecycle hooks for the specified Auto Scaling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecycleHookApi.describeLifecycleHooks({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecycleHookApi.DescribeLifecycleHooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecycleHookApi
  .describeLifecycleHooks({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeLifecycleHooksRequest](src/models/action-describe-lifecycle-hooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecycleHookApi.describeLifecycleHooks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecycleHookApi.DescribeLifecycleHooksError](src/resources/lifecycle-hook-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecycleHookApi.describeLifecycleHooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecycleHookApi.DescribeLifecycleHooksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLifecycleHook(request: LifecycleHookApi.PutLifecycleHookRequest, options?: RequestOptions): ApiPromise&lt;undefined, LifecycleHookApi.PutLifecycleHookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a lifecycle hook for the specified Auto Scaling group. Lifecycle hooks let you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then perform a custom action on instances when the corresponding lifecycle event occurs. This step is a part of the procedure for adding a lifecycle hook to an Auto Scaling group: (Optional) Create a launch template or launch configuration with a user data script that runs while an instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda function and a rule that allows Amazon EventBridge to invoke your Lambda function when an instance is put into a wait state due to a lifecycle hook. (Optional) Create a notification target and an IAM role. The target can be either an Amazon SQS queue or an Amazon SNS topic. The role allows Amazon EC2 Auto Scaling to publish lifecycle notifications to the target. Create the lifecycle hook. Specify whether the hook is used when the instances launch or terminate. If you need more time, record the lifecycle action heartbeat to keep the instance in a wait state using the RecordLifecycleActionHeartbeat API call. If you finish before the timeout period

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.lifecycleHookApi.putLifecycleHook({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LifecycleHookApi.PutLifecycleHookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lifecycleHookApi
  .putLifecycleHook({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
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
| <code>body2</code> | <code>[ActionPutLifecycleHookRequest](src/models/action-put-lifecycle-hook-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lifecycleHookApi.putLifecycleHook(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LifecycleHookApi.PutLifecycleHookError](src/resources/lifecycle-hook-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lifecycleHookApi.putLifecycleHook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LifecycleHookApi.PutLifecycleHookError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoadBalancer

> Source: [LoadBalancer](src/resources/load-balancer.ts)

<details>
<summary><code>attachLoadBalancers(request: LoadBalancer.AttachLoadBalancersRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancer.AttachLoadBalancersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by AttachTrafficSources, which can attach multiple traffic sources types. We recommend using AttachTrafficSources to simplify how you manage traffic sources. However, we continue to support AttachLoadBalancers. You can use both the original AttachLoadBalancers API operation and AttachTrafficSources on the same Auto Scaling group. Attaches one or more Classic Load Balancers to the specified Auto Scaling group. Amazon EC2 Auto Scaling registers the running instances with these Classic Load Balancers. To describe the load balancers for an Auto Scaling group, call the DescribeLoadBalancers API. To detach a load balancer from the Auto Scaling group, call the DetachLoadBalancers API. This operation is additive and does not detach existing Classic Load Balancers or target groups from the Auto Scaling group. For more information, see Use Elastic Load Balancing to distribute traffic across the instances in your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancer.attachLoadBalancers({
    body2: { autoScalingGroupName: "some example string", loadBalancerNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancer.AttachLoadBalancersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancer
  .attachLoadBalancers({
    body2: { autoScalingGroupName: "some example string", loadBalancerNames: ["some example string"] },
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
| <code>body2</code> | <code>[ActionAttachLoadBalancersRequest](src/models/action-attach-load-balancers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancer.attachLoadBalancers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancer.AttachLoadBalancersError](src/resources/load-balancer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancer.attachLoadBalancers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancer.AttachLoadBalancersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancers(request: LoadBalancer.DescribeLoadBalancersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancer.DescribeLoadBalancersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic sources types. We recommend using DescribeTrafficSources to simplify how you manage traffic sources. However, we continue to support DescribeLoadBalancers. You can use both the original DescribeLoadBalancers API operation and DescribeTrafficSources on the same Auto Scaling group. Gets information about the load balancers for the specified Auto Scaling group. This operation describes only Classic Load Balancers. If you have Application Load Balancers, Network Load Balancers, or Gateway Load Balancers, use the DescribeLoadBalancerTargetGroups API instead. To determine the attachment status of the load balancer, use the State element in the response. When you attach a load balancer to an Auto Scaling group, the initial State value is Adding. The state transitions to Added after all Auto Scaling instances are registered with the load balancer. If Elastic Load Balancing health checks are enabled for the Auto Scaling group, the state transitions to InService after at least one Auto Scaling instance passes the health check. When the load balancer is in the InService state, Amazon EC2 Auto Scali

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancer.describeLoadBalancers({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancer.DescribeLoadBalancersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancer
  .describeLoadBalancers({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeLoadBalancersRequest](src/models/action-describe-load-balancers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancer.describeLoadBalancers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancer.DescribeLoadBalancersError](src/resources/load-balancer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancer.describeLoadBalancers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancer.DescribeLoadBalancersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachLoadBalancers(request: LoadBalancer.DetachLoadBalancersRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancer.DetachLoadBalancersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by DetachTrafficSources, which can detach multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DetachLoadBalancers. You can use both the original DetachLoadBalancers API operation and DetachTrafficSources on the same Auto Scaling group. Detaches one or more Classic Load Balancers from the specified Auto Scaling group. This operation detaches only Classic Load Balancers. If you have Application Load Balancers, Network Load Balancers, or Gateway Load Balancers, use the DetachLoadBalancerTargetGroups API instead. When you detach a load balancer, it enters the Removing state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the load balancer using the DescribeLoadBalancers API call. The instances remain running.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancer.detachLoadBalancers({
    body2: { autoScalingGroupName: "some example string", loadBalancerNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancer.DetachLoadBalancersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancer
  .detachLoadBalancers({
    body2: { autoScalingGroupName: "some example string", loadBalancerNames: ["some example string"] },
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
| <code>body2</code> | <code>[ActionDetachLoadBalancersRequest](src/models/action-detach-load-balancers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancer.detachLoadBalancers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancer.DetachLoadBalancersError](src/resources/load-balancer.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancer.detachLoadBalancers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancer.DetachLoadBalancersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoadBalancerTargetGroup

> Source: [LoadBalancerTargetGroup](src/resources/load-balancer-target-group.ts)

<details>
<summary><code>attachLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by AttachTrafficSources, which can attach multiple traffic sources types. We recommend using AttachTrafficSources to simplify how you manage traffic sources. However, we continue to support AttachLoadBalancerTargetGroups. You can use both the original AttachLoadBalancerTargetGroups API operation and AttachTrafficSources on the same Auto Scaling group. Attaches one or more target groups to the specified Auto Scaling group. This operation is used with the following load balancer types: Application Load Balancer - Operates at the application layer (layer 7) and supports HTTP and HTTPS. Network Load Balancer - Operates at the transport layer (layer 4) and supports TCP, TLS, and UDP. Gateway Load Balancer - Operates at the network layer (layer 3). To describe the target groups for an Auto Scaling group, call the DescribeLoadBalancerTargetGroups API. To detach the target group from the Auto Scaling group, call the DetachLoadBalancerTargetGroups API. This operation is additive and does not detach existing target groups or Classic Load Balancers from the Auto Scaling group. For more information, see Use Elastic Load Balancing to distribute traffic across th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerTargetGroup.attachLoadBalancerTargetGroups({
    body2: { autoScalingGroupName: "some example string", targetGroupArNs: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerTargetGroup
  .attachLoadBalancerTargetGroups({
    body2: { autoScalingGroupName: "some example string", targetGroupArNs: ["some example string"] },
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
| <code>body2</code> | <code>[ActionAttachLoadBalancerTargetGroupsRequest](src/models/action-attach-load-balancer-target-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerTargetGroup.attachLoadBalancerTargetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError](src/resources/load-balancer-target-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerTargetGroup.attachLoadBalancerTargetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DescribeLoadBalancerTargetGroups. You can use both the original DescribeLoadBalancerTargetGroups API operation and DescribeTrafficSources on the same Auto Scaling group. Gets information about the Elastic Load Balancing target groups for the specified Auto Scaling group. To determine the attachment status of the target group, use the State element in the response. When you attach a target group to an Auto Scaling group, the initial State value is Adding. The state transitions to Added after all Auto Scaling instances are registered with the target group. If Elastic Load Balancing health checks are enabled for the Auto Scaling group, the state transitions to InService after at least one Auto Scaling instance passes the health check. When the target group is in the InService state, Amazon EC2 Auto Scaling can terminate and replace any instances that are reported as unhealthy. If no registered instances pass the health checks, the target group doesn't enter the 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerTargetGroup.describeLoadBalancerTargetGroups({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerTargetGroup
  .describeLoadBalancerTargetGroups({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeLoadBalancerTargetGroupsRequest](src/models/action-describe-load-balancer-target-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerTargetGroup.describeLoadBalancerTargetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError](src/resources/load-balancer-target-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerTargetGroup.describeLoadBalancerTargetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API operation is superseded by DetachTrafficSources, which can detach multiple traffic sources types. We recommend using DetachTrafficSources to simplify how you manage traffic sources. However, we continue to support DetachLoadBalancerTargetGroups. You can use both the original DetachLoadBalancerTargetGroups API operation and DetachTrafficSources on the same Auto Scaling group. Detaches one or more target groups from the specified Auto Scaling group. When you detach a target group, it enters the Removing state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the target group using the DescribeLoadBalancerTargetGroups API call. The instances remain running. You can use this operation to detach target groups that were attached by using AttachLoadBalancerTargetGroups, but not for target groups that were attached by using AttachTrafficSources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerTargetGroup.detachLoadBalancerTargetGroups({
    body2: { autoScalingGroupName: "some example string", targetGroupArNs: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerTargetGroup
  .detachLoadBalancerTargetGroups({
    body2: { autoScalingGroupName: "some example string", targetGroupArNs: ["some example string"] },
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
| <code>body2</code> | <code>[ActionDetachLoadBalancerTargetGroupsRequest](src/models/action-detach-load-balancer-target-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerTargetGroup.detachLoadBalancerTargetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError](src/resources/load-balancer-target-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerTargetGroup.detachLoadBalancerTargetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NotificationConfigurationApi

> Source: [NotificationConfigurationApi](src/resources/notification-configuration-api.ts)

<details>
<summary><code>deleteNotificationConfiguration(request: NotificationConfigurationApi.DeleteNotificationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotificationConfigurationApi.DeleteNotificationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationConfigurationApi.deleteNotificationConfiguration({
    body2: { autoScalingGroupName: "some example string", topicArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type NotificationConfigurationApi.DeleteNotificationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationConfigurationApi
  .deleteNotificationConfiguration({
    body2: { autoScalingGroupName: "some example string", topicArn: "some example string" },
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
| <code>body2</code> | <code>[ActionDeleteNotificationConfigurationRequest](src/models/action-delete-notification-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationConfigurationApi.deleteNotificationConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationConfigurationApi.DeleteNotificationConfigurationError](src/resources/notification-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationConfigurationApi.deleteNotificationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationConfigurationApi.DeleteNotificationConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeNotificationConfigurations(request: NotificationConfigurationApi.DescribeNotificationConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotificationConfigurationApi.DescribeNotificationConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationConfigurationApi.describeNotificationConfigurations({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type NotificationConfigurationApi.DescribeNotificationConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationConfigurationApi
  .describeNotificationConfigurations({ body2: {} })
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
| <code>body2</code> | <code>[ActionDescribeNotificationConfigurationsRequest](src/models/action-describe-notification-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationConfigurationApi.describeNotificationConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationConfigurationApi.DescribeNotificationConfigurationsError](src/resources/notification-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationConfigurationApi.describeNotificationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationConfigurationApi.DescribeNotificationConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putNotificationConfiguration(request: NotificationConfigurationApi.PutNotificationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, NotificationConfigurationApi.PutNotificationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address. This configuration overwrites any existing configuration. For more information, see Amazon SNS notification options for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. If you exceed your maximum limit of SNS topics, which is 10 per Auto Scaling group, the call fails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notificationConfigurationApi.putNotificationConfiguration({
    body2: {
      autoScalingGroupName: "some example string",
      topicArn: "some example string",
      notificationTypes: ["some example string"],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type NotificationConfigurationApi.PutNotificationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notificationConfigurationApi
  .putNotificationConfiguration({
    body2: {
      autoScalingGroupName: "some example string",
      topicArn: "some example string",
      notificationTypes: ["some example string"],
    },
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
| <code>body2</code> | <code>[ActionPutNotificationConfigurationRequest](src/models/action-put-notification-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notificationConfigurationApi.putNotificationConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NotificationConfigurationApi.PutNotificationConfigurationError](src/resources/notification-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notificationConfigurationApi.putNotificationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NotificationConfigurationApi.PutNotificationConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>attachInstances(request: Operations.AttachInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AttachInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches one or more EC2 instances to the specified Auto Scaling group. When you attach instances, Amazon EC2 Auto Scaling increases the desired capacity of the group by the number of instances being attached. If the number of instances being attached plus the desired capacity of the group exceeds the maximum size of the group, the operation fails. If there is a Classic Load Balancer attached to your Auto Scaling group, the instances are also registered with the load balancer. If there are target groups attached to your Auto Scaling group, the instances are also registered with the target groups. For more information, see Detach or attach instances in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.attachInstances({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AttachInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .attachInstances({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionAttachInstancesRequest](src/models/action-attach-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.attachInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AttachInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.attachInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AttachInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchPutScheduledUpdateGroupAction(request: Operations.BatchPutScheduledUpdateGroupActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchPutScheduledUpdateGroupActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates one or more scheduled scaling actions for an Auto Scaling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchPutScheduledUpdateGroupAction({
    body2: {
      autoScalingGroupName: "some example string",
      scheduledUpdateGroupActions: [{ scheduledActionName: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchPutScheduledUpdateGroupActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchPutScheduledUpdateGroupAction({
    body2: {
      autoScalingGroupName: "some example string",
      scheduledUpdateGroupActions: [{ scheduledActionName: "some example string" }],
    },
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
| <code>body2</code> | <code>[ActionBatchPutScheduledUpdateGroupActionRequest](src/models/action-batch-put-scheduled-update-group-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchPutScheduledUpdateGroupAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchPutScheduledUpdateGroupActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchPutScheduledUpdateGroupAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchPutScheduledUpdateGroupActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelInstanceRefresh(request: Operations.CancelInstanceRefreshRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CancelInstanceRefreshError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an ActiveInstanceRefreshNotFound error occurs. This operation is part of the instance refresh feature in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes. When you cancel an instance refresh, this does not roll back any changes that it made. Use the RollbackInstanceRefresh API to roll back instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.cancelInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelInstanceRefreshError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionCancelInstanceRefreshRequest](src/models/action-cancel-instance-refresh-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelInstanceRefresh(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CancelInstanceRefreshError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelInstanceRefresh(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CancelInstanceRefreshError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>completeLifecycleAction(request: Operations.CompleteLifecycleActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CompleteLifecycleActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Completes the lifecycle action for the specified token or instance with the specified result. This step is a part of the procedure for adding a lifecycle hook to an Auto Scaling group: (Optional) Create a launch template or launch configuration with a user data script that runs while an instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda function and a rule that allows Amazon EventBridge to invoke your Lambda function when an instance is put into a wait state due to a lifecycle hook. (Optional) Create a notification target and an IAM role. The target can be either an Amazon SQS queue or an Amazon SNS topic. The role allows Amazon EC2 Auto Scaling to publish lifecycle notifications to the target. Create the lifecycle hook. Specify whether the hook is used when the instances launch or terminate. If you need more time, record the lifecycle action heartbeat to keep the instance in a wait state. If you finish before the timeout period ends, send a callback by using the CompleteLifecycleAction API call. For more information, see Complete a lifecycle action in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.completeLifecycleAction({
    body2: {
      lifecycleHookName: "some example string",
      autoScalingGroupName: "some example string",
      lifecycleActionResult: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CompleteLifecycleActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .completeLifecycleAction({
    body2: {
      lifecycleHookName: "some example string",
      autoScalingGroupName: "some example string",
      lifecycleActionResult: "some example string",
    },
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
| <code>body2</code> | <code>[ActionCompleteLifecycleActionRequest](src/models/action-complete-lifecycle-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.completeLifecycleAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CompleteLifecycleActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.completeLifecycleAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CompleteLifecycleActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOrUpdateTags(request: Operations.CreateOrUpdateTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateOrUpdateTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates tags for the specified Auto Scaling group. When you specify a tag with a key that already exists, the operation overwrites the previous tag definition, and you do not get an error message. For more information, see Tag Auto Scaling groups and instances in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createOrUpdateTags({ body2: { tags: [{ key: "some example string" }] } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateOrUpdateTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createOrUpdateTags({ body2: { tags: [{ key: "some example string" }] } })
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
| <code>body2</code> | <code>[ActionCreateOrUpdateTagsRequest](src/models/action-create-or-update-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createOrUpdateTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateOrUpdateTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createOrUpdateTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateOrUpdateTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTags(request: Operations.DeleteTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified tags.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteTags({ body2: { tags: [{ key: "some example string" }] } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteTags({ body2: { tags: [{ key: "some example string" }] } })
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
| <code>body2</code> | <code>[ActionDeleteTagsRequest](src/models/action-delete-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeAccountLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the current Amazon EC2 Auto Scaling resource quotas for your account. When you establish an Amazon Web Services account, the account has initial quotas on the maximum number of Auto Scaling groups and launch configurations that you can create in a given Region. For more information, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAccountLimits({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAccountLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAccountLimits({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAccountLimitsRequest](src/models/action-describe-account-limits-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAccountLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeAccountLimitsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAccountLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeAccountLimitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountSettings(request: Operations.DescribeAccountSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeAccountSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the current Amazon EC2 Auto Scaling account settings for your account. Account settings are a framework that allows you to enable or disable features for your account. The framework also gives you visibility into features that will be enforced by a given date, providing a time window to prepare for backwards-incompatible changes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAccountSettings({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAccountSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAccountSettings({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAccountSettingsRequest](src/models/action-describe-account-settings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAccountSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeAccountSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAccountSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeAccountSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAdjustmentTypes(request: Operations.DescribeAdjustmentTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeAdjustmentTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the available adjustment types for step scaling and simple scaling policies. The following adjustment types are supported: ChangeInCapacity ExactCapacity PercentChangeInCapacity

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAdjustmentTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAdjustmentTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAdjustmentTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAdjustmentTypesRequest](src/models/action-describe-adjustment-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAdjustmentTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeAdjustmentTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAdjustmentTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeAdjustmentTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAutoScalingInstances(request: Operations.DescribeAutoScalingInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeAutoScalingInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the Auto Scaling instances in the account and Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAutoScalingInstances({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAutoScalingInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAutoScalingInstances({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAutoScalingInstancesRequest](src/models/action-describe-auto-scaling-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAutoScalingInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeAutoScalingInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAutoScalingInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeAutoScalingInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAutoScalingNotificationTypes(request: Operations.DescribeAutoScalingNotificationTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeAutoScalingNotificationTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the notification types that are supported by Amazon EC2 Auto Scaling.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAutoScalingNotificationTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAutoScalingNotificationTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAutoScalingNotificationTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeAutoScalingNotificationTypesRequest](src/models/action-describe-auto-scaling-notification-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAutoScalingNotificationTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeAutoScalingNotificationTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAutoScalingNotificationTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeAutoScalingNotificationTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstanceRefreshes(request: Operations.DescribeInstanceRefreshesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeInstanceRefreshesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the instance refreshes for the specified Auto Scaling group from the previous six weeks. This operation is part of the instance refresh feature in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes. To help you determine the status of an instance refresh, Amazon EC2 Auto Scaling returns information about the instance refreshes you previously initiated, including their status, start time, end time, the percentage of the instance refresh that is complete, and the number of instances remaining to update before the instance refresh is complete. If a rollback is initiated while an instance refresh is in progress, Amazon EC2 Auto Scaling also returns information about the rollback of the instance refresh.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeInstanceRefreshes({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeInstanceRefreshesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeInstanceRefreshes({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeInstanceRefreshesRequest](src/models/action-describe-instance-refreshes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeInstanceRefreshes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeInstanceRefreshesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeInstanceRefreshes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeInstanceRefreshesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLifecycleHookTypes(request: Operations.DescribeLifecycleHookTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeLifecycleHookTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the available types of lifecycle hooks. The following hook types are supported: autoscaling:EC2_INSTANCE_LAUNCHING autoscaling:EC2_INSTANCE_TERMINATING

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeLifecycleHookTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeLifecycleHookTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeLifecycleHookTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeLifecycleHookTypesRequest](src/models/action-describe-lifecycle-hook-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeLifecycleHookTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeLifecycleHookTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeLifecycleHookTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeLifecycleHookTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetricCollectionTypes(request: Operations.DescribeMetricCollectionTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetricCollectionTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetricCollectionTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetricCollectionTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeMetricCollectionTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeMetricCollectionTypesRequest](src/models/action-describe-metric-collection-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetricCollectionTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetricCollectionTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetricCollectionTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetricCollectionTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScalingActivities(request: Operations.DescribeScalingActivitiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeScalingActivitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the scaling activities in the account and Region. When scaling events occur, you see a record of the scaling activity in the scaling activities. For more information, see Verify a scaling activity for an Auto Scaling group in the Amazon EC2 Auto Scaling User Guide. If the scaling event succeeds, the value of the StatusCode element in the response is Successful. If an attempt to launch instances failed, the StatusCode value is Failed or Cancelled and the StatusMessage element in the response indicates the cause of the failure. For help interpreting the StatusMessage, see Troubleshooting Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeScalingActivities({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeScalingActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeScalingActivities({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeScalingActivitiesRequest](src/models/action-describe-scaling-activities-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeScalingActivities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeScalingActivitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeScalingActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeScalingActivitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScalingPlanResources(request: Operations.DescribeScalingPlanResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeScalingPlanResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the scalable resources in the specified scaling plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeScalingPlanResources({
    xAmzTarget: XAmzTarget.AnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeScalingPlanResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeScalingPlanResources({
    xAmzTarget: XAmzTarget.AnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources,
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
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeScalingPlanResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeScalingPlanResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeScalingPlanResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeScalingPlanResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScalingProcessTypes(request: Operations.DescribeScalingProcessTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeScalingProcessTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the scaling process types for use with the ResumeProcesses and SuspendProcesses APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeScalingProcessTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeScalingProcessTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeScalingProcessTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeScalingProcessTypesRequest](src/models/action-describe-scaling-process-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeScalingProcessTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeScalingProcessTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeScalingProcessTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeScalingProcessTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTags(request: Operations.DescribeTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified tags. You can use filters to limit the results. For example, you can query for the tags for a specific Auto Scaling group. You can specify multiple values for a filter. A tag must match at least one of the specified values for it to be included in the results. You can also specify multiple filters. The result includes information for a particular tag only if it matches all the filters. If there's no match, no special message is returned. For more information, see Tag Auto Scaling groups and instances in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTags({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeTags({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeTagsRequest](src/models/action-describe-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTerminationPolicyTypes(request: Operations.DescribeTerminationPolicyTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTerminationPolicyTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the termination policies supported by Amazon EC2 Auto Scaling. For more information, see Configure termination policies for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTerminationPolicyTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTerminationPolicyTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeTerminationPolicyTypes({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeTerminationPolicyTypesRequest](src/models/action-describe-termination-policy-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTerminationPolicyTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTerminationPolicyTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTerminationPolicyTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTerminationPolicyTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachInstances(request: Operations.DetachInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DetachInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more instances from the specified Auto Scaling group. After the instances are detached, you can manage them independent of the Auto Scaling group. If you do not specify the option to decrement the desired capacity, Amazon EC2 Auto Scaling launches instances to replace the ones that are detached. If there is a Classic Load Balancer attached to the Auto Scaling group, the instances are deregistered from the load balancer. If there are target groups attached to the Auto Scaling group, the instances are deregistered from the target groups. For more information, see Detach or attach instances in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.detachInstances({
    body2: { autoScalingGroupName: "some example string", shouldDecrementDesiredCapacity: true },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DetachInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .detachInstances({
    body2: { autoScalingGroupName: "some example string", shouldDecrementDesiredCapacity: true },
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
| <code>body2</code> | <code>[ActionDetachInstancesRequest](src/models/action-detach-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detachInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DetachInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.detachInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DetachInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableMetricsCollection(request: Operations.DisableMetricsCollectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableMetricsCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables group metrics collection for the specified Auto Scaling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableMetricsCollection({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableMetricsCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disableMetricsCollection({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDisableMetricsCollectionRequest](src/models/action-disable-metrics-collection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableMetricsCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableMetricsCollectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableMetricsCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableMetricsCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableMetricsCollection(request: Operations.EnableMetricsCollectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableMetricsCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables group metrics collection for the specified Auto Scaling group. You can use these metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For more information, see Monitor CloudWatch metrics for your Auto Scaling groups and instances in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableMetricsCollection({
    body2: { autoScalingGroupName: "some example string", granularity: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableMetricsCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .enableMetricsCollection({
    body2: { autoScalingGroupName: "some example string", granularity: "some example string" },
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
| <code>body2</code> | <code>[ActionEnableMetricsCollectionRequest](src/models/action-enable-metrics-collection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableMetricsCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableMetricsCollectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableMetricsCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableMetricsCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enterStandby(request: Operations.EnterStandbyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnterStandbyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves the specified instances into the standby state. If you choose to decrement the desired capacity of the Auto Scaling group, the instances can enter standby as long as the desired capacity of the Auto Scaling group after the instances are placed into standby is equal to or greater than the minimum capacity of the group. If you choose not to decrement the desired capacity of the Auto Scaling group, the Auto Scaling group launches new instances to replace the instances on standby. For more information, see Temporarily removing instances from your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enterStandby({
    body2: { autoScalingGroupName: "some example string", shouldDecrementDesiredCapacity: true },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnterStandbyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .enterStandby({
    body2: { autoScalingGroupName: "some example string", shouldDecrementDesiredCapacity: true },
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
| <code>body2</code> | <code>[ActionEnterStandbyRequest](src/models/action-enter-standby-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enterStandby(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnterStandbyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enterStandby(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnterStandbyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exitStandby(request: Operations.ExitStandbyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ExitStandbyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves the specified instances out of the standby state. After you put the instances back in service, the desired capacity is incremented. For more information, see Temporarily removing instances from your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.exitStandby({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExitStandbyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .exitStandby({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionExitStandbyRequest](src/models/action-exit-standby-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.exitStandby(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ExitStandbyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.exitStandby(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ExitStandbyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPredictiveScalingForecast(request: Operations.GetPredictiveScalingForecastRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPredictiveScalingForecastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the forecast data for a predictive scaling policy. Load forecasts are predictions of the hourly load values using historical load data from CloudWatch and an analysis of historical trends. Capacity forecasts are represented as predicted values for the minimum capacity that is needed on an hourly basis, based on the hourly load forecast. A minimum of 24 hours of data is required to create the initial forecasts. However, having a full 14 days of historical data results in more accurate forecasts. For more information, see Predictive scaling for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPredictiveScalingForecast({
    body2: {
      autoScalingGroupName: "some example string",
      policyName: "some example string",
      startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
      endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPredictiveScalingForecastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPredictiveScalingForecast({
    body2: {
      autoScalingGroupName: "some example string",
      policyName: "some example string",
      startTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
      endTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    },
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
| <code>body2</code> | <code>[ActionGetPredictiveScalingForecastRequest](src/models/action-get-predictive-scaling-forecast-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPredictiveScalingForecast(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPredictiveScalingForecastError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPredictiveScalingForecast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPredictiveScalingForecastError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScalingPlanResourceForecastData(request: Operations.GetScalingPlanResourceForecastDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetScalingPlanResourceForecastDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the forecast data for a scalable resource. Capacity forecasts are represented as predicted values, or data points, that are calculated using historical data points from a specified CloudWatch load metric. Data points are available for up to 56 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getScalingPlanResourceForecastData({
    xAmzTarget:
      XAmzTargetGetScalingPlanResourceForecastData.AnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetScalingPlanResourceForecastDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getScalingPlanResourceForecastData({
    xAmzTarget:
      XAmzTargetGetScalingPlanResourceForecastData.AnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetGetScalingPlanResourceForecastData](src/models/xamz-target-get-scaling-plan-resource-forecast-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getScalingPlanResourceForecastData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetScalingPlanResourceForecastDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getScalingPlanResourceForecastData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetScalingPlanResourceForecastDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>launchInstances(request: Operations.LaunchInstancesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.LaunchInstancesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Launches a specified number of instances in an Auto Scaling group. Returns instance IDs and other details if launch is successful or error details if launch is unsuccessful.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.launchInstances({
    body2: {
      autoScalingGroupName: "some example string",
      requestedCapacity: 1,
      clientToken: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.LaunchInstancesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .launchInstances({
    body2: {
      autoScalingGroupName: "some example string",
      requestedCapacity: 1,
      clientToken: "some example string",
    },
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
| <code>body2</code> | <code>[ActionLaunchInstancesRequest](src/models/action-launch-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.launchInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.LaunchInstancesApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.launchInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.LaunchInstancesApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountSetting(request: Operations.PutAccountSettingRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an account setting for your account. You can use this operation to opt in or opt out of features provided through account settings when permitted. Account settings give you control over features that might have backwards-incompatible changes. When Amazon EC2 Auto Scaling introduces such changes, account settings allow you to test and adopt new features. Some account settings are enforced after a specified date. This means that after the enforcement date, you can no longer modify the setting.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putAccountSetting({
    body2: { name: "some example string", value: "some example string" },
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
  .putAccountSetting({ body2: { name: "some example string", value: "some example string" } })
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
| <code>body2</code> | <code>[ActionPutAccountSettingRequest](src/models/action-put-account-setting-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAccountSetting(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.putAccountSetting(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putScalingPolicy(request: Operations.PutScalingPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutScalingPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to scale an Auto Scaling group based on configurable metrics. If no policies are defined, the dynamic scaling and predictive scaling features are not used. For more information about using dynamic scaling, see Target tracking scaling policies and Step and simple scaling policies in the Amazon EC2 Auto Scaling User Guide. For more information about using predictive scaling, see Predictive scaling for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. You can view the scaling policies for an Auto Scaling group using the DescribePolicies API call. If you are no longer using a scaling policy, you can delete it by calling the DeletePolicy API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putScalingPolicy({
    body2: { autoScalingGroupName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutScalingPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putScalingPolicy({
    body2: { autoScalingGroupName: "some example string", policyName: "some example string" },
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
| <code>body2</code> | <code>[ActionPutScalingPolicyRequest](src/models/action-put-scaling-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putScalingPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutScalingPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putScalingPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutScalingPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putScheduledUpdateGroupAction(request: Operations.PutScheduledUpdateGroupActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutScheduledUpdateGroupActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a scheduled scaling action for an Auto Scaling group. For more information, see Scheduled scaling in the Amazon EC2 Auto Scaling User Guide. You can view the scheduled actions for an Auto Scaling group using the DescribeScheduledActions API call. If you are no longer using a scheduled action, you can delete it by calling the DeleteScheduledAction API. If you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putScheduledUpdateGroupAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutScheduledUpdateGroupActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putScheduledUpdateGroupAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionName: "some example string" },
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
| <code>body2</code> | <code>[ActionPutScheduledUpdateGroupActionRequest](src/models/action-put-scheduled-update-group-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putScheduledUpdateGroupAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutScheduledUpdateGroupActionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putScheduledUpdateGroupAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutScheduledUpdateGroupActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>recordLifecycleActionHeartbeat(request: Operations.RecordLifecycleActionHeartbeatRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RecordLifecycleActionHeartbeatError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Records a heartbeat for the lifecycle action associated with the specified token or instance. This extends the timeout by the length of time defined using the PutLifecycleHook API call. This step is a part of the procedure for adding a lifecycle hook to an Auto Scaling group: (Optional) Create a launch template or launch configuration with a user data script that runs while an instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda function and a rule that allows Amazon EventBridge to invoke your Lambda function when an instance is put into a wait state due to a lifecycle hook. (Optional) Create a notification target and an IAM role. The target can be either an Amazon SQS queue or an Amazon SNS topic. The role allows Amazon EC2 Auto Scaling to publish lifecycle notifications to the target. Create the lifecycle hook. Specify whether the hook is used when the instances launch or terminate. If you need more time, record the lifecycle action heartbeat to keep the instance in a wait state. If you finish before the timeout period ends, send a callback by using the CompleteLifecycleAction API call. For more information, see Amazon EC2 Auto Scaling lifecycle hooks i

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.recordLifecycleActionHeartbeat({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RecordLifecycleActionHeartbeatError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .recordLifecycleActionHeartbeat({
    body2: { lifecycleHookName: "some example string", autoScalingGroupName: "some example string" },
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
| <code>body2</code> | <code>[ActionRecordLifecycleActionHeartbeatRequest](src/models/action-record-lifecycle-action-heartbeat-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.recordLifecycleActionHeartbeat(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RecordLifecycleActionHeartbeatError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.recordLifecycleActionHeartbeat(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RecordLifecycleActionHeartbeatError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeProcesses(request: Operations.ResumeProcessesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ResumeProcessesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resumes the specified suspended auto scaling processes, or all suspended process, for the specified Auto Scaling group. For more information, see Suspend and resume Amazon EC2 Auto Scaling processes in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.resumeProcesses({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResumeProcessesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .resumeProcesses({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionResumeProcessesRequest](src/models/action-resume-processes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resumeProcesses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ResumeProcessesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resumeProcesses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ResumeProcessesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollbackInstanceRefresh(request: Operations.RollbackInstanceRefreshRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RollbackInstanceRefreshError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an instance refresh that is in progress and rolls back any changes that it made. Amazon EC2 Auto Scaling replaces any instances that were replaced during the instance refresh. This restores your Auto Scaling group to the configuration that it was using before the start of the instance refresh. This operation is part of the instance refresh feature in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes. A rollback is not supported in the following situations: There is no desired configuration specified for the instance refresh. The Auto Scaling group has a launch template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for the ImageId property. The Auto Scaling group uses the launch template's $Latest or $Default version. When you receive a successful response from this operation, Amazon EC2 Auto Scaling immediately begins replacing instances. You can check the status of this operation through the DescribeInstanceRefreshes API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rollbackInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RollbackInstanceRefreshError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rollbackInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionRollbackInstanceRefreshRequest](src/models/action-rollback-instance-refresh-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rollbackInstanceRefresh(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RollbackInstanceRefreshError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rollbackInstanceRefresh(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RollbackInstanceRefreshError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setDesiredCapacity(request: Operations.SetDesiredCapacityRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetDesiredCapacityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the size of the specified Auto Scaling group. If a scale-in activity occurs as a result of a new DesiredCapacity value that is lower than the current size of the group, the Auto Scaling group uses its termination policy to determine which instances to terminate. For more information, see Manual scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setDesiredCapacity({
    body2: { autoScalingGroupName: "some example string", desiredCapacity: 1 },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetDesiredCapacityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setDesiredCapacity({ body2: { autoScalingGroupName: "some example string", desiredCapacity: 1 } })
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
| <code>body2</code> | <code>[ActionSetDesiredCapacityRequest](src/models/action-set-desired-capacity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setDesiredCapacity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetDesiredCapacityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setDesiredCapacity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetDesiredCapacityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setInstanceHealth(request: Operations.SetInstanceHealthRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetInstanceHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the health status of the specified instance. For more information, see Set up a custom health check for your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setInstanceHealth({
    body2: { instanceId: "some example string", healthStatus: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetInstanceHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setInstanceHealth({ body2: { instanceId: "some example string", healthStatus: "some example string" } })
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
| <code>body2</code> | <code>[ActionSetInstanceHealthRequest](src/models/action-set-instance-health-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setInstanceHealth(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetInstanceHealthError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setInstanceHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetInstanceHealthError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setInstanceProtection(request: Operations.SetInstanceProtectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetInstanceProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool. For more information, see Use instance scale-in protection in the Amazon EC2 Auto Scaling User Guide. If you exceed your maximum limit of instance IDs, which is 50 per Auto Scaling group, the call fails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setInstanceProtection({
    body2: {
      instanceIds: ["some example string"],
      autoScalingGroupName: "some example string",
      protectedFromScaleIn: true,
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetInstanceProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setInstanceProtection({
    body2: {
      instanceIds: ["some example string"],
      autoScalingGroupName: "some example string",
      protectedFromScaleIn: true,
    },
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
| <code>body2</code> | <code>[ActionSetInstanceProtectionRequest](src/models/action-set-instance-protection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setInstanceProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetInstanceProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setInstanceProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetInstanceProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startInstanceRefresh(request: Operations.StartInstanceRefreshRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartInstanceRefreshError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an instance refresh. This operation is part of the instance refresh feature in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group. This feature is helpful, for example, when you have a new AMI or a new user data script. You just need to create a new launch template that specifies the new AMI or user data script. Then start an instance refresh to immediately begin the process of updating instances in the group. If successful, the request's response contains a unique ID that you can use to track the progress of the instance refresh. To query its status, call the DescribeInstanceRefreshes API. To describe the instance refreshes that have already run, call the DescribeInstanceRefreshes API. To cancel an instance refresh that is in progress, use the CancelInstanceRefresh API. An instance refresh might fail for several reasons, such as EC2 launch failures, misconfigured health checks, or not ignoring or allowing the termination of instances that are in Standby state or protected from scale in. You can monitor for failed EC2 launches using the scaling activities. To find the scaling activities, call the DescribeScalingActivities API. If you enable 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartInstanceRefreshError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startInstanceRefresh({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionStartInstanceRefreshRequest](src/models/action-start-instance-refresh-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startInstanceRefresh(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartInstanceRefreshError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startInstanceRefresh(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartInstanceRefreshError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suspendProcesses(request: Operations.SuspendProcessesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SuspendProcessesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Suspends the specified auto scaling processes, or all processes, for the specified Auto Scaling group. If you suspend either the Launch or Terminate process types, it can prevent other process types from functioning properly. For more information, see Suspend and resume Amazon EC2 Auto Scaling processes in the Amazon EC2 Auto Scaling User Guide. To resume processes that have been suspended, call the ResumeProcesses API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.suspendProcesses({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SuspendProcessesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .suspendProcesses({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionSuspendProcessesRequest](src/models/action-suspend-processes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.suspendProcesses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SuspendProcessesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.suspendProcesses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SuspendProcessesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>terminateInstanceInAutoScalingGroup(request: Operations.TerminateInstanceInAutoScalingGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TerminateInstanceInAutoScalingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Terminates the specified instance and optionally adjusts the desired group size. This operation cannot be called on instances in a warm pool. This call simply makes a termination request. The instances are not terminated immediately. When an instance is terminated, the instance status changes to terminated. You can't connect to or start an instance after you've terminated it. If you do not specify the option to decrement the desired capacity, Amazon EC2 Auto Scaling launches instances to replace the ones that are terminated. To terminate multiple instances in a single call, use the InstanceIds and AutoScalingGroupName parameters instead of InstanceId. When terminating multiple instances, the response populates Activities instead of Activity. By default, Amazon EC2 Auto Scaling balances instances across all Availability Zones. If you decrement the desired capacity, your Auto Scaling group can become unbalanced between Availability Zones. Amazon EC2 Auto Scaling tries to rebalance the group, and rebalancing might terminate instances in other zones. For more information, see Manual scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.terminateInstanceInAutoScalingGroup({
    body2: { shouldDecrementDesiredCapacity: true },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TerminateInstanceInAutoScalingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .terminateInstanceInAutoScalingGroup({ body2: { shouldDecrementDesiredCapacity: true } })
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
| <code>body2</code> | <code>[ActionTerminateInstanceInAutoScalingGroupRequest](src/models/action-terminate-instance-in-auto-scaling-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.terminateInstanceInAutoScalingGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TerminateInstanceInAutoScalingGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.terminateInstanceInAutoScalingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TerminateInstanceInAutoScalingGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policy

> Source: [Policy](src/resources/policy.ts)

<details>
<summary><code>deletePolicy(request: Policy.DeletePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policy.DeletePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified scaling policy. Deleting either a step scaling policy or a simple scaling policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer has an associated action. For more information, see Delete a scaling policy in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policy.deletePolicy({ body2: { policyName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Policy.DeletePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .deletePolicy({ body2: { policyName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDeletePolicyRequest](src/models/action-delete-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.deletePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policy.DeletePolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.deletePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policy.DeletePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePolicies(request: Policy.DescribePoliciesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policy.DescribePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the scaling policies in the account and Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policy.describePolicies({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Policy.DescribePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.describePolicies({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribePoliciesRequest](src/models/action-describe-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.describePolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policy.DescribePoliciesError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.describePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policy.DescribePoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executePolicy(request: Policy.ExecutePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Policy.ExecutePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes the specified policy. This can be useful for testing the design of your scaling policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.policy.executePolicy({ body2: { policyName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Policy.ExecutePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .executePolicy({ body2: { policyName: "some example string" } })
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
| <code>body2</code> | <code>[ActionExecutePolicyRequest](src/models/action-execute-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.executePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Policy.ExecutePolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.executePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Policy.ExecutePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ScalingPlanApi

> Source: [ScalingPlanApi](src/resources/scaling-plan-api.ts)

<details>
<summary><code>createScalingPlan(request: ScalingPlanApi.CreateScalingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScalingPlanApi.CreateScalingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a scaling plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scalingPlanApi.createScalingPlan({
    xAmzTarget: XAmzTargetAutoScalingScalingPlanApi.AnyScaleScalingPlannerFrontendServiceCreateScalingPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScalingPlanApi.CreateScalingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scalingPlanApi
  .createScalingPlan({
    xAmzTarget: XAmzTargetAutoScalingScalingPlanApi.AnyScaleScalingPlannerFrontendServiceCreateScalingPlan,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetAutoScalingScalingPlanApi](src/models/xamz-target-auto-scaling-scaling-plan-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scalingPlanApi.createScalingPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScalingPlanApi.CreateScalingPlanError](src/resources/scaling-plan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scalingPlanApi.createScalingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScalingPlanApi.CreateScalingPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScalingPlan(request: ScalingPlanApi.DeleteScalingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScalingPlanApi.DeleteScalingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified scaling plan. Deleting a scaling plan deletes the underlying ScalingInstruction for all of the scalable resources that are covered by the plan. If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scalingPlanApi.deleteScalingPlan({
    xAmzTarget: XAmzTargetDeleteScalingPlan.AnyScaleScalingPlannerFrontendServiceDeleteScalingPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScalingPlanApi.DeleteScalingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scalingPlanApi
  .deleteScalingPlan({
    xAmzTarget: XAmzTargetDeleteScalingPlan.AnyScaleScalingPlannerFrontendServiceDeleteScalingPlan,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteScalingPlan](src/models/xamz-target-delete-scaling-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scalingPlanApi.deleteScalingPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScalingPlanApi.DeleteScalingPlanError](src/resources/scaling-plan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scalingPlanApi.deleteScalingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScalingPlanApi.DeleteScalingPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScalingPlans(request: ScalingPlanApi.DescribeScalingPlansRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScalingPlanApi.DescribeScalingPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes one or more of your scaling plans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scalingPlanApi.describeScalingPlans({
    xAmzTarget: XAmzTargetDescribeScalingPlans.AnyScaleScalingPlannerFrontendServiceDescribeScalingPlans,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScalingPlanApi.DescribeScalingPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scalingPlanApi
  .describeScalingPlans({
    xAmzTarget: XAmzTargetDescribeScalingPlans.AnyScaleScalingPlannerFrontendServiceDescribeScalingPlans,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeScalingPlans](src/models/xamz-target-describe-scaling-plans.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scalingPlanApi.describeScalingPlans(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScalingPlanApi.DescribeScalingPlansError](src/resources/scaling-plan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scalingPlanApi.describeScalingPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScalingPlanApi.DescribeScalingPlansError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScalingPlan(request: ScalingPlanApi.UpdateScalingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScalingPlanApi.UpdateScalingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified scaling plan. You cannot update a scaling plan if it is in the process of being created, updated, or deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scalingPlanApi.updateScalingPlan({
    xAmzTarget: XAmzTargetUpdateScalingPlan.AnyScaleScalingPlannerFrontendServiceUpdateScalingPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScalingPlanApi.UpdateScalingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scalingPlanApi
  .updateScalingPlan({
    xAmzTarget: XAmzTargetUpdateScalingPlan.AnyScaleScalingPlannerFrontendServiceUpdateScalingPlan,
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
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateScalingPlan](src/models/xamz-target-update-scaling-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scalingPlanApi.updateScalingPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScalingPlanApi.UpdateScalingPlanError](src/resources/scaling-plan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scalingPlanApi.updateScalingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScalingPlanApi.UpdateScalingPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ScheduledAction

> Source: [ScheduledAction](src/resources/scheduled-action.ts)

<details>
<summary><code>batchDeleteScheduledAction(request: ScheduledAction.BatchDeleteScheduledActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledAction.BatchDeleteScheduledActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more scheduled actions for the specified Auto Scaling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledAction.batchDeleteScheduledAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledAction.BatchDeleteScheduledActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledAction
  .batchDeleteScheduledAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionNames: ["some example string"] },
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
| <code>body2</code> | <code>[ActionBatchDeleteScheduledActionRequest](src/models/action-batch-delete-scheduled-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledAction.batchDeleteScheduledAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledAction.BatchDeleteScheduledActionError](src/resources/scheduled-action.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledAction.batchDeleteScheduledAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledAction.BatchDeleteScheduledActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScheduledAction(request: ScheduledAction.DeleteScheduledActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledAction.DeleteScheduledActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified scheduled action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledAction.deleteScheduledAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledAction.DeleteScheduledActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledAction
  .deleteScheduledAction({
    body2: { autoScalingGroupName: "some example string", scheduledActionName: "some example string" },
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
| <code>body2</code> | <code>[ActionDeleteScheduledActionRequest](src/models/action-delete-scheduled-action-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledAction.deleteScheduledAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledAction.DeleteScheduledActionError](src/resources/scheduled-action.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledAction.deleteScheduledAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledAction.DeleteScheduledActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeScheduledActions(request: ScheduledAction.DescribeScheduledActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledAction.DescribeScheduledActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the scheduled actions that haven't run or that have not reached their end time. To describe the scaling activities for scheduled actions that have already run, call the DescribeScalingActivities API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledAction.describeScheduledActions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledAction.DescribeScheduledActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledAction.describeScheduledActions({ body2: {} }).asApiResult();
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
| <code>body2</code> | <code>[ActionDescribeScheduledActionsRequest](src/models/action-describe-scheduled-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledAction.describeScheduledActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledAction.DescribeScheduledActionsError](src/resources/scheduled-action.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledAction.describeScheduledActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledAction.DescribeScheduledActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrafficSource

> Source: [TrafficSource](src/resources/traffic-source.ts)

<details>
<summary><code>attachTrafficSources(request: TrafficSource.AttachTrafficSourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrafficSource.AttachTrafficSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches one or more traffic sources to the specified Auto Scaling group. You can use any of the following as traffic sources for an Auto Scaling group: Application Load Balancer Classic Load Balancer Gateway Load Balancer Network Load Balancer VPC Lattice This operation is additive and does not detach existing traffic sources from the Auto Scaling group. After the operation completes, use the DescribeTrafficSources API to return details about the state of the attachments between traffic sources and your Auto Scaling group. To detach a traffic source from the Auto Scaling group, call the DetachTrafficSources API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trafficSource.attachTrafficSources({
    body2: {
      autoScalingGroupName: "some example string",
      trafficSources: [{ identifier: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrafficSource.AttachTrafficSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trafficSource
  .attachTrafficSources({
    body2: {
      autoScalingGroupName: "some example string",
      trafficSources: [{ identifier: "some example string" }],
    },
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
| <code>body2</code> | <code>[ActionAttachTrafficSourcesRequest](src/models/action-attach-traffic-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trafficSource.attachTrafficSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrafficSource.AttachTrafficSourcesError](src/resources/traffic-source.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trafficSource.attachTrafficSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrafficSource.AttachTrafficSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrafficSources(request: TrafficSource.DescribeTrafficSourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TrafficSource.DescribeTrafficSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the traffic sources for the specified Auto Scaling group. You can optionally provide a traffic source type. If you provide a traffic source type, then the results only include that traffic source type. If you do not provide a traffic source type, then the results include all the traffic sources for the specified Auto Scaling group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trafficSource.describeTrafficSources({
    body2: { autoScalingGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrafficSource.DescribeTrafficSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trafficSource
  .describeTrafficSources({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeTrafficSourcesRequest](src/models/action-describe-traffic-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trafficSource.describeTrafficSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrafficSource.DescribeTrafficSourcesError](src/resources/traffic-source.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trafficSource.describeTrafficSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrafficSource.DescribeTrafficSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachTrafficSources(request: TrafficSource.DetachTrafficSourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrafficSource.DetachTrafficSourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches one or more traffic sources from the specified Auto Scaling group. When you detach a traffic source, it enters the Removing state while deregistering the instances in the group. When all instances are deregistered, then you can no longer describe the traffic source using the DescribeTrafficSources API call. The instances continue to run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trafficSource.detachTrafficSources({
    body2: {
      autoScalingGroupName: "some example string",
      trafficSources: [{ identifier: "some example string" }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrafficSource.DetachTrafficSourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trafficSource
  .detachTrafficSources({
    body2: {
      autoScalingGroupName: "some example string",
      trafficSources: [{ identifier: "some example string" }],
    },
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
| <code>body2</code> | <code>[ActionDetachTrafficSourcesRequest](src/models/action-detach-traffic-sources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trafficSource.detachTrafficSources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrafficSource.DetachTrafficSourcesError](src/resources/traffic-source.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trafficSource.detachTrafficSources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrafficSource.DetachTrafficSourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WarmPool

> Source: [WarmPool](src/resources/warm-pool.ts)

<details>
<summary><code>deleteWarmPool(request: WarmPool.DeleteWarmPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, WarmPool.DeleteWarmPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the warm pool for the specified Auto Scaling group. For more information, see Warm pools for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.warmPool.deleteWarmPool({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type WarmPool.DeleteWarmPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.warmPool
  .deleteWarmPool({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDeleteWarmPoolRequest](src/models/action-delete-warm-pool-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.warmPool.deleteWarmPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WarmPool.DeleteWarmPoolError](src/resources/warm-pool.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.warmPool.deleteWarmPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WarmPool.DeleteWarmPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWarmPool(request: WarmPool.DescribeWarmPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, WarmPool.DescribeWarmPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a warm pool and its instances. For more information, see Warm pools for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.warmPool.describeWarmPool({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type WarmPool.DescribeWarmPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.warmPool
  .describeWarmPool({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionDescribeWarmPoolRequest](src/models/action-describe-warm-pool-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.warmPool.describeWarmPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WarmPool.DescribeWarmPoolError](src/resources/warm-pool.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.warmPool.describeWarmPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WarmPool.DescribeWarmPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putWarmPool(request: WarmPool.PutWarmPoolRequest, options?: RequestOptions): ApiPromise&lt;undefined, WarmPool.PutWarmPoolError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a warm pool for the specified Auto Scaling group. A warm pool is a pool of pre-initialized EC2 instances that sits alongside the Auto Scaling group. Whenever your application needs to scale out, the Auto Scaling group can draw on the warm pool to meet its new desired capacity. This operation must be called from the Region in which the Auto Scaling group was created. You can view the instances in the warm pool using the DescribeWarmPool API call. If you are no longer using a warm pool, you can delete it by calling the DeleteWarmPool API. For more information, see Warm pools for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.warmPool.putWarmPool({ body2: { autoScalingGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type WarmPool.PutWarmPoolError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.warmPool
  .putWarmPool({ body2: { autoScalingGroupName: "some example string" } })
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
| <code>body2</code> | <code>[ActionPutWarmPoolRequest](src/models/action-put-warm-pool-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.warmPool.putWarmPool(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WarmPool.PutWarmPoolError](src/resources/warm-pool.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.warmPool.putWarmPool(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WarmPool.PutWarmPoolError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEc2AutoScalingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

