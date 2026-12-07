<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrafficSource — operations

Accessor: `client.trafficSource` · Source: `src/resources/traffic-source.ts` · 3 operations · Request and error types: namespace `TrafficSource`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachTrafficSources

- **Signature**: `attachTrafficSources(request: TrafficSource.AttachTrafficSourcesRequest, options?: RequestOptions): ApiPromise<undefined, TrafficSource.AttachTrafficSourcesError>`
- **Wire**: `POST /?Action=AttachTrafficSources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `TrafficSource.AttachTrafficSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficSource.AttachTrafficSourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachTrafficSourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachTrafficSourcesRequest` | `actionAttachTrafficSourcesRequestSchema` | `src/models/action-attach-traffic-sources-request.ts` |

### describeTrafficSources

- **Signature**: `describeTrafficSources(request: TrafficSource.DescribeTrafficSourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, TrafficSource.DescribeTrafficSourcesError>`
- **Wire**: `POST /?Action=DescribeTrafficSources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `TrafficSource.DescribeTrafficSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficSource.DescribeTrafficSourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrafficSourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrafficSourcesRequest` | `actionDescribeTrafficSourcesRequestSchema` | `src/models/action-describe-traffic-sources-request.ts` |

### detachTrafficSources

- **Signature**: `detachTrafficSources(request: TrafficSource.DetachTrafficSourcesRequest, options?: RequestOptions): ApiPromise<undefined, TrafficSource.DetachTrafficSourcesError>`
- **Wire**: `POST /?Action=DetachTrafficSources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `TrafficSource.DetachTrafficSourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrafficSource.DetachTrafficSourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachTrafficSourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachTrafficSourcesRequest` | `actionDetachTrafficSourcesRequestSchema` | `src/models/action-detach-traffic-sources-request.ts` |

