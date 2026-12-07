<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policy — operations

Accessor: `client.policy` · Source: `src/resources/policy.ts` · 3 operations · Request and error types: namespace `Policy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-ec2-auto-scaling`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deletePolicy

- **Signature**: `deletePolicy(request: Policy.DeletePolicyRequest, options?: RequestOptions): ApiPromise<undefined, Policy.DeletePolicyError>`
- **Wire**: `POST /?Action=DeletePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Policy.DeletePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.DeletePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeletePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeletePolicyRequest` | `actionDeletePolicyRequestSchema` | `src/models/action-delete-policy-request.ts` |

### describePolicies

- **Signature**: `describePolicies(request: Policy.DescribePoliciesRequest, options?: RequestOptions): ApiPromise<undefined, Policy.DescribePoliciesError>`
- **Wire**: `POST /?Action=DescribePolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Policy.DescribePoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.DescribePoliciesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePoliciesRequest` | `actionDescribePoliciesRequestSchema` | `src/models/action-describe-policies-request.ts` |

### executePolicy

- **Signature**: `executePolicy(request: Policy.ExecutePolicyRequest, options?: RequestOptions): ApiPromise<undefined, Policy.ExecutePolicyError>`
- **Wire**: `POST /?Action=ExecutePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonEc2AutoScalingError` with `kind: "api"`, an instance of `Policy.ExecutePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.ExecutePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExecutePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExecutePolicyRequest` | `actionExecutePolicyRequestSchema` | `src/models/action-execute-policy-request.ts` |

