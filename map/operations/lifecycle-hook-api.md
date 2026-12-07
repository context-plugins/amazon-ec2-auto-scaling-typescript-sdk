<!-- Generated file — do not edit; regenerated with the SDK. -->

# LifecycleHookApi — operations

Accessor: `client.lifecycleHookApi` · Source: `src/resources/lifecycle-hook-api.ts` · 3 operations · Request and error types: namespace `LifecycleHookApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteLifecycleHook

- **Signature**: `deleteLifecycleHook(request: LifecycleHookApi.DeleteLifecycleHookRequest, options?: RequestOptions): ApiPromise<undefined, LifecycleHookApi.DeleteLifecycleHookError>`
- **Wire**: `POST /?Action=DeleteLifecycleHook`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LifecycleHookApi.DeleteLifecycleHookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecycleHookApi.DeleteLifecycleHookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLifecycleHookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLifecycleHookRequest` | `actionDeleteLifecycleHookRequestSchema` | `src/models/action-delete-lifecycle-hook-request.ts` |

### describeLifecycleHooks

- **Signature**: `describeLifecycleHooks(request: LifecycleHookApi.DescribeLifecycleHooksRequest, options?: RequestOptions): ApiPromise<undefined, LifecycleHookApi.DescribeLifecycleHooksError>`
- **Wire**: `POST /?Action=DescribeLifecycleHooks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LifecycleHookApi.DescribeLifecycleHooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecycleHookApi.DescribeLifecycleHooksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLifecycleHooksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLifecycleHooksRequest` | `actionDescribeLifecycleHooksRequestSchema` | `src/models/action-describe-lifecycle-hooks-request.ts` |

### putLifecycleHook

- **Signature**: `putLifecycleHook(request: LifecycleHookApi.PutLifecycleHookRequest, options?: RequestOptions): ApiPromise<undefined, LifecycleHookApi.PutLifecycleHookError>`
- **Wire**: `POST /?Action=PutLifecycleHook`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LifecycleHookApi.PutLifecycleHookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LifecycleHookApi.PutLifecycleHookRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutLifecycleHookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutLifecycleHookRequest` | `actionPutLifecycleHookRequestSchema` | `src/models/action-put-lifecycle-hook-request.ts` |

