<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 39 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachInstances

- **Signature**: `attachInstances(request: Operations.AttachInstancesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.AttachInstancesError>`
- **Wire**: `POST /?Action=AttachInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.AttachInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AttachInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachInstancesRequest` | `actionAttachInstancesRequestSchema` | `src/models/action-attach-instances-request.ts` |

### batchPutScheduledUpdateGroupAction

- **Signature**: `batchPutScheduledUpdateGroupAction(request: Operations.BatchPutScheduledUpdateGroupActionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.BatchPutScheduledUpdateGroupActionError>`
- **Wire**: `POST /?Action=BatchPutScheduledUpdateGroupAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.BatchPutScheduledUpdateGroupActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchPutScheduledUpdateGroupActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionBatchPutScheduledUpdateGroupActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionBatchPutScheduledUpdateGroupActionRequest` | `actionBatchPutScheduledUpdateGroupActionRequestSchema` | `src/models/action-batch-put-scheduled-update-group-action-request.ts` |

### cancelInstanceRefresh

- **Signature**: `cancelInstanceRefresh(request: Operations.CancelInstanceRefreshRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CancelInstanceRefreshError>`
- **Wire**: `POST /?Action=CancelInstanceRefresh`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.CancelInstanceRefreshError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelInstanceRefreshRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelInstanceRefreshRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelInstanceRefreshRequest` | `actionCancelInstanceRefreshRequestSchema` | `src/models/action-cancel-instance-refresh-request.ts` |

### completeLifecycleAction

- **Signature**: `completeLifecycleAction(request: Operations.CompleteLifecycleActionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CompleteLifecycleActionError>`
- **Wire**: `POST /?Action=CompleteLifecycleAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.CompleteLifecycleActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CompleteLifecycleActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCompleteLifecycleActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCompleteLifecycleActionRequest` | `actionCompleteLifecycleActionRequestSchema` | `src/models/action-complete-lifecycle-action-request.ts` |

### createOrUpdateTags

- **Signature**: `createOrUpdateTags(request: Operations.CreateOrUpdateTagsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreateOrUpdateTagsError>`
- **Wire**: `POST /?Action=CreateOrUpdateTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.CreateOrUpdateTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateOrUpdateTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateOrUpdateTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateOrUpdateTagsRequest` | `actionCreateOrUpdateTagsRequestSchema` | `src/models/action-create-or-update-tags-request.ts` |

### deleteTags

- **Signature**: `deleteTags(request: Operations.DeleteTagsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteTagsError>`
- **Wire**: `POST /?Action=DeleteTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DeleteTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTagsRequest` | `actionDeleteTagsRequestSchema` | `src/models/action-delete-tags-request.ts` |

### describeAccountLimits

- **Signature**: `describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeAccountLimitsError>`
- **Wire**: `POST /?Action=DescribeAccountLimits`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeAccountLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAccountLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountLimitsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountLimitsRequest` | `actionDescribeAccountLimitsRequestSchema` | `src/models/action-describe-account-limits-request.ts` |

### describeAccountSettings

- **Signature**: `describeAccountSettings(request: Operations.DescribeAccountSettingsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeAccountSettingsError>`
- **Wire**: `POST /?Action=DescribeAccountSettings`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeAccountSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAccountSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountSettingsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountSettingsRequest` | `actionDescribeAccountSettingsRequestSchema` | `src/models/action-describe-account-settings-request.ts` |

### describeAdjustmentTypes

- **Signature**: `describeAdjustmentTypes(request: Operations.DescribeAdjustmentTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeAdjustmentTypesError>`
- **Wire**: `POST /?Action=DescribeAdjustmentTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeAdjustmentTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAdjustmentTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAdjustmentTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAdjustmentTypesRequest` | `actionDescribeAdjustmentTypesRequestSchema` | `src/models/action-describe-adjustment-types-request.ts` |

### describeAutoScalingInstances

- **Signature**: `describeAutoScalingInstances(request: Operations.DescribeAutoScalingInstancesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeAutoScalingInstancesError>`
- **Wire**: `POST /?Action=DescribeAutoScalingInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeAutoScalingInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAutoScalingInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAutoScalingInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAutoScalingInstancesRequest` | `actionDescribeAutoScalingInstancesRequestSchema` | `src/models/action-describe-auto-scaling-instances-request.ts` |

### describeAutoScalingNotificationTypes

- **Signature**: `describeAutoScalingNotificationTypes(request: Operations.DescribeAutoScalingNotificationTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeAutoScalingNotificationTypesError>`
- **Wire**: `POST /?Action=DescribeAutoScalingNotificationTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeAutoScalingNotificationTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeAutoScalingNotificationTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAutoScalingNotificationTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAutoScalingNotificationTypesRequest` | `actionDescribeAutoScalingNotificationTypesRequestSchema` | `src/models/action-describe-auto-scaling-notification-types-request.ts` |

### describeInstanceRefreshes

- **Signature**: `describeInstanceRefreshes(request: Operations.DescribeInstanceRefreshesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeInstanceRefreshesError>`
- **Wire**: `POST /?Action=DescribeInstanceRefreshes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeInstanceRefreshesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeInstanceRefreshesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceRefreshesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceRefreshesRequest` | `actionDescribeInstanceRefreshesRequestSchema` | `src/models/action-describe-instance-refreshes-request.ts` |

### describeLifecycleHookTypes

- **Signature**: `describeLifecycleHookTypes(request: Operations.DescribeLifecycleHookTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeLifecycleHookTypesError>`
- **Wire**: `POST /?Action=DescribeLifecycleHookTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeLifecycleHookTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeLifecycleHookTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLifecycleHookTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLifecycleHookTypesRequest` | `actionDescribeLifecycleHookTypesRequestSchema` | `src/models/action-describe-lifecycle-hook-types-request.ts` |

### describeMetricCollectionTypes

- **Signature**: `describeMetricCollectionTypes(request: Operations.DescribeMetricCollectionTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetricCollectionTypesError>`
- **Wire**: `POST /?Action=DescribeMetricCollectionTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeMetricCollectionTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetricCollectionTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeMetricCollectionTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeMetricCollectionTypesRequest` | `actionDescribeMetricCollectionTypesRequestSchema` | `src/models/action-describe-metric-collection-types-request.ts` |

### describeScalingActivities

- **Signature**: `describeScalingActivities(request: Operations.DescribeScalingActivitiesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeScalingActivitiesError>`
- **Wire**: `POST /?Action=DescribeScalingActivities`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeScalingActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeScalingActivitiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeScalingActivitiesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeScalingActivitiesRequest` | `actionDescribeScalingActivitiesRequestSchema` | `src/models/action-describe-scaling-activities-request.ts` |

### describeScalingPlanResources

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeScalingPlanResources(request: Operations.DescribeScalingPlanResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeScalingPlanResourcesError>`
- **Wire**: `POST /#DescribeScalingPlanResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeScalingPlanResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeScalingPlanResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeScalingProcessTypes

- **Signature**: `describeScalingProcessTypes(request: Operations.DescribeScalingProcessTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeScalingProcessTypesError>`
- **Wire**: `POST /?Action=DescribeScalingProcessTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeScalingProcessTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeScalingProcessTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeScalingProcessTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeScalingProcessTypesRequest` | `actionDescribeScalingProcessTypesRequestSchema` | `src/models/action-describe-scaling-process-types-request.ts` |

### describeTags

- **Signature**: `describeTags(request: Operations.DescribeTagsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTagsError>`
- **Wire**: `POST /?Action=DescribeTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTagsRequest` | `actionDescribeTagsRequestSchema` | `src/models/action-describe-tags-request.ts` |

### describeTerminationPolicyTypes

- **Signature**: `describeTerminationPolicyTypes(request: Operations.DescribeTerminationPolicyTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTerminationPolicyTypesError>`
- **Wire**: `POST /?Action=DescribeTerminationPolicyTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DescribeTerminationPolicyTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTerminationPolicyTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTerminationPolicyTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTerminationPolicyTypesRequest` | `actionDescribeTerminationPolicyTypesRequestSchema` | `src/models/action-describe-termination-policy-types-request.ts` |

### detachInstances

- **Signature**: `detachInstances(request: Operations.DetachInstancesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DetachInstancesError>`
- **Wire**: `POST /?Action=DetachInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DetachInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DetachInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachInstancesRequest` | `actionDetachInstancesRequestSchema` | `src/models/action-detach-instances-request.ts` |

### disableMetricsCollection

- **Signature**: `disableMetricsCollection(request: Operations.DisableMetricsCollectionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DisableMetricsCollectionError>`
- **Wire**: `POST /?Action=DisableMetricsCollection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.DisableMetricsCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableMetricsCollectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableMetricsCollectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableMetricsCollectionRequest` | `actionDisableMetricsCollectionRequestSchema` | `src/models/action-disable-metrics-collection-request.ts` |

### enableMetricsCollection

- **Signature**: `enableMetricsCollection(request: Operations.EnableMetricsCollectionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnableMetricsCollectionError>`
- **Wire**: `POST /?Action=EnableMetricsCollection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.EnableMetricsCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableMetricsCollectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableMetricsCollectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableMetricsCollectionRequest` | `actionEnableMetricsCollectionRequestSchema` | `src/models/action-enable-metrics-collection-request.ts` |

### enterStandby

- **Signature**: `enterStandby(request: Operations.EnterStandbyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnterStandbyError>`
- **Wire**: `POST /?Action=EnterStandby`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.EnterStandbyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnterStandbyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnterStandbyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnterStandbyRequest` | `actionEnterStandbyRequestSchema` | `src/models/action-enter-standby-request.ts` |

### exitStandby

- **Signature**: `exitStandby(request: Operations.ExitStandbyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ExitStandbyError>`
- **Wire**: `POST /?Action=ExitStandby`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.ExitStandbyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExitStandbyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExitStandbyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExitStandbyRequest` | `actionExitStandbyRequestSchema` | `src/models/action-exit-standby-request.ts` |

### getPredictiveScalingForecast

- **Signature**: `getPredictiveScalingForecast(request: Operations.GetPredictiveScalingForecastRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPredictiveScalingForecastError>`
- **Wire**: `POST /?Action=GetPredictiveScalingForecast`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.GetPredictiveScalingForecastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPredictiveScalingForecastRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetPredictiveScalingForecastRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetPredictiveScalingForecastRequest` | `actionGetPredictiveScalingForecastRequestSchema` | `src/models/action-get-predictive-scaling-forecast-request.ts` |

### getScalingPlanResourceForecastData

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getScalingPlanResourceForecastData(request: Operations.GetScalingPlanResourceForecastDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetScalingPlanResourceForecastDataError>`
- **Wire**: `POST /#GetScalingPlanResourceForecastData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.GetScalingPlanResourceForecastDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetScalingPlanResourceForecastDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetScalingPlanResourceForecastData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetScalingPlanResourceForecastData` | `xAmzTargetGetScalingPlanResourceForecastDataSchema` | `src/models/xamz-target-get-scaling-plan-resource-forecast-data.ts` |

### launchInstances

- **Signature**: `launchInstances(request: Operations.LaunchInstancesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.LaunchInstancesApiError>`
- **Wire**: `POST /?Action=LaunchInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.LaunchInstancesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.LaunchInstancesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionLaunchInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionLaunchInstancesRequest` | `actionLaunchInstancesRequestSchema` | `src/models/action-launch-instances-request.ts` |

### putAccountSetting

- **Signature**: `putAccountSetting(request: Operations.PutAccountSettingRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=PutAccountSetting`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.PutAccountSettingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutAccountSettingRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutAccountSettingRequest` | `actionPutAccountSettingRequestSchema` | `src/models/action-put-account-setting-request.ts` |

### putScalingPolicy

- **Signature**: `putScalingPolicy(request: Operations.PutScalingPolicyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PutScalingPolicyError>`
- **Wire**: `POST /?Action=PutScalingPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.PutScalingPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutScalingPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutScalingPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutScalingPolicyRequest` | `actionPutScalingPolicyRequestSchema` | `src/models/action-put-scaling-policy-request.ts` |

### putScheduledUpdateGroupAction

- **Signature**: `putScheduledUpdateGroupAction(request: Operations.PutScheduledUpdateGroupActionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PutScheduledUpdateGroupActionError>`
- **Wire**: `POST /?Action=PutScheduledUpdateGroupAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.PutScheduledUpdateGroupActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutScheduledUpdateGroupActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutScheduledUpdateGroupActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutScheduledUpdateGroupActionRequest` | `actionPutScheduledUpdateGroupActionRequestSchema` | `src/models/action-put-scheduled-update-group-action-request.ts` |

### recordLifecycleActionHeartbeat

- **Signature**: `recordLifecycleActionHeartbeat(request: Operations.RecordLifecycleActionHeartbeatRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RecordLifecycleActionHeartbeatError>`
- **Wire**: `POST /?Action=RecordLifecycleActionHeartbeat`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.RecordLifecycleActionHeartbeatError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RecordLifecycleActionHeartbeatRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRecordLifecycleActionHeartbeatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRecordLifecycleActionHeartbeatRequest` | `actionRecordLifecycleActionHeartbeatRequestSchema` | `src/models/action-record-lifecycle-action-heartbeat-request.ts` |

### resumeProcesses

- **Signature**: `resumeProcesses(request: Operations.ResumeProcessesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ResumeProcessesError>`
- **Wire**: `POST /?Action=ResumeProcesses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.ResumeProcessesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResumeProcessesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResumeProcessesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResumeProcessesRequest` | `actionResumeProcessesRequestSchema` | `src/models/action-resume-processes-request.ts` |

### rollbackInstanceRefresh

- **Signature**: `rollbackInstanceRefresh(request: Operations.RollbackInstanceRefreshRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RollbackInstanceRefreshError>`
- **Wire**: `POST /?Action=RollbackInstanceRefresh`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.RollbackInstanceRefreshError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RollbackInstanceRefreshRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRollbackInstanceRefreshRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRollbackInstanceRefreshRequest` | `actionRollbackInstanceRefreshRequestSchema` | `src/models/action-rollback-instance-refresh-request.ts` |

### setDesiredCapacity

- **Signature**: `setDesiredCapacity(request: Operations.SetDesiredCapacityRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetDesiredCapacityError>`
- **Wire**: `POST /?Action=SetDesiredCapacity`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.SetDesiredCapacityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetDesiredCapacityRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetDesiredCapacityRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetDesiredCapacityRequest` | `actionSetDesiredCapacityRequestSchema` | `src/models/action-set-desired-capacity-request.ts` |

### setInstanceHealth

- **Signature**: `setInstanceHealth(request: Operations.SetInstanceHealthRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetInstanceHealthError>`
- **Wire**: `POST /?Action=SetInstanceHealth`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.SetInstanceHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetInstanceHealthRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetInstanceHealthRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetInstanceHealthRequest` | `actionSetInstanceHealthRequestSchema` | `src/models/action-set-instance-health-request.ts` |

### setInstanceProtection

- **Signature**: `setInstanceProtection(request: Operations.SetInstanceProtectionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetInstanceProtectionError>`
- **Wire**: `POST /?Action=SetInstanceProtection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.SetInstanceProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetInstanceProtectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetInstanceProtectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetInstanceProtectionRequest` | `actionSetInstanceProtectionRequestSchema` | `src/models/action-set-instance-protection-request.ts` |

### startInstanceRefresh

- **Signature**: `startInstanceRefresh(request: Operations.StartInstanceRefreshRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartInstanceRefreshError>`
- **Wire**: `POST /?Action=StartInstanceRefresh`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.StartInstanceRefreshError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartInstanceRefreshRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartInstanceRefreshRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartInstanceRefreshRequest` | `actionStartInstanceRefreshRequestSchema` | `src/models/action-start-instance-refresh-request.ts` |

### suspendProcesses

- **Signature**: `suspendProcesses(request: Operations.SuspendProcessesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SuspendProcessesError>`
- **Wire**: `POST /?Action=SuspendProcesses`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.SuspendProcessesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SuspendProcessesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSuspendProcessesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSuspendProcessesRequest` | `actionSuspendProcessesRequestSchema` | `src/models/action-suspend-processes-request.ts` |

### terminateInstanceInAutoScalingGroup

- **Signature**: `terminateInstanceInAutoScalingGroup(request: Operations.TerminateInstanceInAutoScalingGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TerminateInstanceInAutoScalingGroupError>`
- **Wire**: `POST /?Action=TerminateInstanceInAutoScalingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Operations.TerminateInstanceInAutoScalingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TerminateInstanceInAutoScalingGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTerminateInstanceInAutoScalingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTerminateInstanceInAutoScalingGroupRequest` | `actionTerminateInstanceInAutoScalingGroupRequestSchema` | `src/models/action-terminate-instance-in-auto-scaling-group-request.ts` |

