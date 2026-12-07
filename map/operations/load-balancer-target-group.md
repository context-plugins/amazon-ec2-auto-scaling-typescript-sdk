<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoadBalancerTargetGroup — operations

Accessor: `client.loadBalancerTargetGroup` · Source: `src/resources/load-balancer-target-group.ts` · 3 operations · Request and error types: namespace `LoadBalancerTargetGroup`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachLoadBalancerTargetGroups

- **Signature**: `attachLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError>`
- **Wire**: `POST /?Action=AttachLoadBalancerTargetGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachLoadBalancerTargetGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachLoadBalancerTargetGroupsRequest` | `actionAttachLoadBalancerTargetGroupsRequestSchema` | `src/models/action-attach-load-balancer-target-groups-request.ts` |

### describeLoadBalancerTargetGroups

- **Signature**: `describeLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError>`
- **Wire**: `POST /?Action=DescribeLoadBalancerTargetGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancerTargetGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancerTargetGroupsRequest` | `actionDescribeLoadBalancerTargetGroupsRequestSchema` | `src/models/action-describe-load-balancer-target-groups-request.ts` |

### detachLoadBalancerTargetGroups

- **Signature**: `detachLoadBalancerTargetGroups(request: LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError>`
- **Wire**: `POST /?Action=DetachLoadBalancerTargetGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachLoadBalancerTargetGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachLoadBalancerTargetGroupsRequest` | `actionDetachLoadBalancerTargetGroupsRequestSchema` | `src/models/action-detach-load-balancer-target-groups-request.ts` |

