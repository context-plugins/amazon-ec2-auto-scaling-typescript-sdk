<!-- Generated file — do not edit; regenerated with the SDK. -->

# AutoScalingGroupApi — operations

Accessor: `client.autoScalingGroupApi` · Source: `src/resources/auto-scaling-group-api.ts` · 4 operations · Request and error types: namespace `AutoScalingGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAutoScalingGroup

- **Signature**: `createAutoScalingGroup(request: AutoScalingGroupApi.CreateAutoScalingGroupRequest, options?: RequestOptions): ApiPromise<undefined, AutoScalingGroupApi.CreateAutoScalingGroupError>`
- **Wire**: `POST /?Action=CreateAutoScalingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `AutoScalingGroupApi.CreateAutoScalingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutoScalingGroupApi.CreateAutoScalingGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateAutoScalingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateAutoScalingGroupRequest` | `actionCreateAutoScalingGroupRequestSchema` | `src/models/action-create-auto-scaling-group-request.ts` |

### deleteAutoScalingGroup

- **Signature**: `deleteAutoScalingGroup(request: AutoScalingGroupApi.DeleteAutoScalingGroupRequest, options?: RequestOptions): ApiPromise<undefined, AutoScalingGroupApi.DeleteAutoScalingGroupError>`
- **Wire**: `POST /?Action=DeleteAutoScalingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `AutoScalingGroupApi.DeleteAutoScalingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutoScalingGroupApi.DeleteAutoScalingGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteAutoScalingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteAutoScalingGroupRequest` | `actionDeleteAutoScalingGroupRequestSchema` | `src/models/action-delete-auto-scaling-group-request.ts` |

### describeAutoScalingGroups

- **Signature**: `describeAutoScalingGroups(request: AutoScalingGroupApi.DescribeAutoScalingGroupsRequest, options?: RequestOptions): ApiPromise<undefined, AutoScalingGroupApi.DescribeAutoScalingGroupsError>`
- **Wire**: `POST /?Action=DescribeAutoScalingGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `AutoScalingGroupApi.DescribeAutoScalingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutoScalingGroupApi.DescribeAutoScalingGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAutoScalingGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAutoScalingGroupsRequest` | `actionDescribeAutoScalingGroupsRequestSchema` | `src/models/action-describe-auto-scaling-groups-request.ts` |

### updateAutoScalingGroup

- **Signature**: `updateAutoScalingGroup(request: AutoScalingGroupApi.UpdateAutoScalingGroupRequest, options?: RequestOptions): ApiPromise<undefined, AutoScalingGroupApi.UpdateAutoScalingGroupError>`
- **Wire**: `POST /?Action=UpdateAutoScalingGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `AutoScalingGroupApi.UpdateAutoScalingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AutoScalingGroupApi.UpdateAutoScalingGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateAutoScalingGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateAutoScalingGroupRequest` | `actionUpdateAutoScalingGroupRequestSchema` | `src/models/action-update-auto-scaling-group-request.ts` |

