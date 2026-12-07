<!-- Generated file — do not edit; regenerated with the SDK. -->

# LaunchConfigurationApi — operations

Accessor: `client.launchConfigurationApi` · Source: `src/resources/launch-configuration-api.ts` · 3 operations · Request and error types: namespace `LaunchConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLaunchConfiguration

- **Signature**: `createLaunchConfiguration(request: LaunchConfigurationApi.CreateLaunchConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, LaunchConfigurationApi.CreateLaunchConfigurationError>`
- **Wire**: `POST /?Action=CreateLaunchConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LaunchConfigurationApi.CreateLaunchConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LaunchConfigurationApi.CreateLaunchConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLaunchConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLaunchConfigurationRequest` | `actionCreateLaunchConfigurationRequestSchema` | `src/models/action-create-launch-configuration-request.ts` |

### deleteLaunchConfiguration

- **Signature**: `deleteLaunchConfiguration(request: LaunchConfigurationApi.DeleteLaunchConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, LaunchConfigurationApi.DeleteLaunchConfigurationError>`
- **Wire**: `POST /?Action=DeleteLaunchConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LaunchConfigurationApi.DeleteLaunchConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LaunchConfigurationApi.DeleteLaunchConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLaunchConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLaunchConfigurationRequest` | `actionDeleteLaunchConfigurationRequestSchema` | `src/models/action-delete-launch-configuration-request.ts` |

### describeLaunchConfigurations

- **Signature**: `describeLaunchConfigurations(request: LaunchConfigurationApi.DescribeLaunchConfigurationsRequest, options?: RequestOptions): ApiPromise<undefined, LaunchConfigurationApi.DescribeLaunchConfigurationsError>`
- **Wire**: `POST /?Action=DescribeLaunchConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `LaunchConfigurationApi.DescribeLaunchConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LaunchConfigurationApi.DescribeLaunchConfigurationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLaunchConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLaunchConfigurationsRequest` | `actionDescribeLaunchConfigurationsRequestSchema` | `src/models/action-describe-launch-configurations-request.ts` |

