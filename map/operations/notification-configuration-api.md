<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotificationConfigurationApi — operations

Accessor: `client.notificationConfigurationApi` · Source: `src/resources/notification-configuration-api.ts` · 3 operations · Request and error types: namespace `NotificationConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteNotificationConfiguration

- **Signature**: `deleteNotificationConfiguration(request: NotificationConfigurationApi.DeleteNotificationConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, NotificationConfigurationApi.DeleteNotificationConfigurationError>`
- **Wire**: `POST /?Action=DeleteNotificationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `NotificationConfigurationApi.DeleteNotificationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationConfigurationApi.DeleteNotificationConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteNotificationConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteNotificationConfigurationRequest` | `actionDeleteNotificationConfigurationRequestSchema` | `src/models/action-delete-notification-configuration-request.ts` |

### describeNotificationConfigurations

- **Signature**: `describeNotificationConfigurations(request: NotificationConfigurationApi.DescribeNotificationConfigurationsRequest, options?: RequestOptions): ApiPromise<undefined, NotificationConfigurationApi.DescribeNotificationConfigurationsError>`
- **Wire**: `POST /?Action=DescribeNotificationConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `NotificationConfigurationApi.DescribeNotificationConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationConfigurationApi.DescribeNotificationConfigurationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeNotificationConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeNotificationConfigurationsRequest` | `actionDescribeNotificationConfigurationsRequestSchema` | `src/models/action-describe-notification-configurations-request.ts` |

### putNotificationConfiguration

- **Signature**: `putNotificationConfiguration(request: NotificationConfigurationApi.PutNotificationConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, NotificationConfigurationApi.PutNotificationConfigurationError>`
- **Wire**: `POST /?Action=PutNotificationConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `NotificationConfigurationApi.PutNotificationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotificationConfigurationApi.PutNotificationConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPutNotificationConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPutNotificationConfigurationRequest` | `actionPutNotificationConfigurationRequestSchema` | `src/models/action-put-notification-configuration-request.ts` |

