<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoadBalancer — operations

Accessor: `client.loadBalancer` · Source: `src/resources/load-balancer.ts` · 3 operations · Request and error types: namespace `LoadBalancer`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachLoadBalancers

- **Signature**: `attachLoadBalancers(request: LoadBalancer.AttachLoadBalancersRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancer.AttachLoadBalancersError>`
- **Wire**: `POST /?Action=AttachLoadBalancers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancer.AttachLoadBalancersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancer.AttachLoadBalancersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachLoadBalancersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachLoadBalancersRequest` | `actionAttachLoadBalancersRequestSchema` | `src/models/action-attach-load-balancers-request.ts` |

### describeLoadBalancers

- **Signature**: `describeLoadBalancers(request: LoadBalancer.DescribeLoadBalancersRequestParams, options?: RequestOptions): ApiPromise<undefined, LoadBalancer.DescribeLoadBalancersError>`
- **Wire**: `POST /?Action=DescribeLoadBalancers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancer.DescribeLoadBalancersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancer.DescribeLoadBalancersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancersRequest` | `actionDescribeLoadBalancersRequestSchema` | `src/models/action-describe-load-balancers-request.ts` |

### detachLoadBalancers

- **Signature**: `detachLoadBalancers(request: LoadBalancer.DetachLoadBalancersRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancer.DetachLoadBalancersError>`
- **Wire**: `POST /?Action=DetachLoadBalancers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LoadBalancer.DetachLoadBalancersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancer.DetachLoadBalancersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachLoadBalancersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachLoadBalancersRequest` | `actionDetachLoadBalancersRequestSchema` | `src/models/action-detach-load-balancers-request.ts` |

