<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScalingPlanApi — operations

Accessor: `client.scalingPlanApi` · Source: `src/resources/scaling-plan-api.ts` · 4 operations · Request and error types: namespace `ScalingPlanApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createScalingPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createScalingPlan(request: ScalingPlanApi.CreateScalingPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, ScalingPlanApi.CreateScalingPlanError>`
- **Wire**: `POST /#CreateScalingPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScalingPlanApi.CreateScalingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScalingPlanApi.CreateScalingPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAutoScalingScalingPlanApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAutoScalingScalingPlanApi` | `xAmzTargetAutoScalingScalingPlanApiSchema` | `src/models/xamz-target-auto-scaling-scaling-plan-api.ts` |

### deleteScalingPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteScalingPlan(request: ScalingPlanApi.DeleteScalingPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, ScalingPlanApi.DeleteScalingPlanError>`
- **Wire**: `POST /#DeleteScalingPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScalingPlanApi.DeleteScalingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScalingPlanApi.DeleteScalingPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteScalingPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteScalingPlan` | `xAmzTargetDeleteScalingPlanSchema` | `src/models/xamz-target-delete-scaling-plan.ts` |

### describeScalingPlans

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeScalingPlans(request: ScalingPlanApi.DescribeScalingPlansRequestParams, options?: RequestOptions): ApiPromise<undefined, ScalingPlanApi.DescribeScalingPlansError>`
- **Wire**: `POST /#DescribeScalingPlans`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScalingPlanApi.DescribeScalingPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScalingPlanApi.DescribeScalingPlansRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeScalingPlans` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeScalingPlans` | `xAmzTargetDescribeScalingPlansSchema` | `src/models/xamz-target-describe-scaling-plans.ts` |

### updateScalingPlan

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateScalingPlan(request: ScalingPlanApi.UpdateScalingPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, ScalingPlanApi.UpdateScalingPlanError>`
- **Wire**: `POST /#UpdateScalingPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScalingPlanApi.UpdateScalingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScalingPlanApi.UpdateScalingPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateScalingPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateScalingPlan` | `xAmzTargetUpdateScalingPlanSchema` | `src/models/xamz-target-update-scaling-plan.ts` |

