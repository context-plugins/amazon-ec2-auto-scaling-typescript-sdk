<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScheduledAction — operations

Accessor: `client.scheduledAction` · Source: `src/resources/scheduled-action.ts` · 3 operations · Request and error types: namespace `ScheduledAction`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDeleteScheduledAction

- **Signature**: `batchDeleteScheduledAction(request: ScheduledAction.BatchDeleteScheduledActionRequest, options?: RequestOptions): ApiPromise<undefined, ScheduledAction.BatchDeleteScheduledActionError>`
- **Wire**: `POST /?Action=BatchDeleteScheduledAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScheduledAction.BatchDeleteScheduledActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledAction.BatchDeleteScheduledActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionBatchDeleteScheduledActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionBatchDeleteScheduledActionRequest` | `actionBatchDeleteScheduledActionRequestSchema` | `src/models/action-batch-delete-scheduled-action-request.ts` |

### deleteScheduledAction

- **Signature**: `deleteScheduledAction(request: ScheduledAction.DeleteScheduledActionRequest, options?: RequestOptions): ApiPromise<undefined, ScheduledAction.DeleteScheduledActionError>`
- **Wire**: `POST /?Action=DeleteScheduledAction`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScheduledAction.DeleteScheduledActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledAction.DeleteScheduledActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteScheduledActionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteScheduledActionRequest` | `actionDeleteScheduledActionRequestSchema` | `src/models/action-delete-scheduled-action-request.ts` |

### describeScheduledActions

- **Signature**: `describeScheduledActions(request: ScheduledAction.DescribeScheduledActionsRequest, options?: RequestOptions): ApiPromise<undefined, ScheduledAction.DescribeScheduledActionsError>`
- **Wire**: `POST /?Action=DescribeScheduledActions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `ScheduledAction.DescribeScheduledActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledAction.DescribeScheduledActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeScheduledActionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeScheduledActionsRequest` | `actionDescribeScheduledActionsRequestSchema` | `src/models/action-describe-scheduled-actions-request.ts` |

