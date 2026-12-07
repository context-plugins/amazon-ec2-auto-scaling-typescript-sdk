<!-- Generated file — do not edit; regenerated with the SDK. -->

# WarmPool — operations

Accessor: `client.warmPool` · Source: `src/resources/warm-pool.ts` · 3 operations · Request and error types: namespace `WarmPool`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteWarmPool

- **Signature**: `deleteWarmPool(request: WarmPool.DeleteWarmPoolRequest, options?: RequestOptions): ApiPromise<undefined, WarmPool.DeleteWarmPoolError>`
- **Wire**: `POST /?Action=DeleteWarmPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `WarmPool.DeleteWarmPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WarmPool.DeleteWarmPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteWarmPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteWarmPoolRequest` | `actionDeleteWarmPoolRequestSchema` | `src/models/action-delete-warm-pool-request.ts` |

### describeWarmPool

- **Signature**: `describeWarmPool(request: WarmPool.DescribeWarmPoolRequest, options?: RequestOptions): ApiPromise<undefined, WarmPool.DescribeWarmPoolError>`
- **Wire**: `POST /?Action=DescribeWarmPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `WarmPool.DescribeWarmPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WarmPool.DescribeWarmPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeWarmPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeWarmPoolRequest` | `actionDescribeWarmPoolRequestSchema` | `src/models/action-describe-warm-pool-request.ts` |

### putWarmPool

- **Signature**: `putWarmPool(request: WarmPool.PutWarmPoolRequest, options?: RequestOptions): ApiPromise<undefined, WarmPool.PutWarmPoolError>`
- **Wire**: `POST /?Action=PutWarmPool`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `WarmPool.PutWarmPoolError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WarmPool.PutWarmPoolRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutWarmPoolRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutWarmPoolRequest` | `actionPutWarmPoolRequestSchema` | `src/models/action-put-warm-pool-request.ts` |

