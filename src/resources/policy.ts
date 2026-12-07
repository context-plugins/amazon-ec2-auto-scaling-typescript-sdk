import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeletePolicyRequestSchema,
  type ActionDeletePolicyRequest,
} from "../models/action-delete-policy-request.js";
import {
  actionDescribePoliciesRequestSchema,
  type ActionDescribePoliciesRequest,
} from "../models/action-describe-policies-request.js";
import {
  actionExecutePolicyRequestSchema,
  type ActionExecutePolicyRequest,
} from "../models/action-execute-policy-request.js";
import type { Servers } from "../servers.js";

export class Policy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Policy
   *
   * @remarks
   * Deletes the specified scaling policy. Deleting either a step scaling policy or a simple scaling
   * policy deletes the underlying alarm action, but does not delete the alarm, even if it no longer
   * has an associated action. For more information, see Delete a scaling policy in the Amazon EC2
   * Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Policy.DeletePolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePolicy(
    request: Policy.DeletePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policy.DeletePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeletePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeletePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policy.DeletePolicyError,
      },
      options,
    );
  }

  /**
   * Describe Policies
   *
   * @remarks
   * Gets information about the scaling policies in the account and Region.
   *
   * @returns Success
   *
   * @throws {@link Policy.DescribePoliciesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePolicies(
    request: Policy.DescribePoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policy.DescribePoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribePoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policy.DescribePoliciesError,
      },
      options,
    );
  }

  /**
   * Execute Policy
   *
   * @remarks
   * Executes the specified policy. This can be useful for testing the design of your scaling
   * policy.
   *
   * @returns Success
   *
   * @throws {@link Policy.ExecutePolicyError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executePolicy(
    request: Policy.ExecutePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Policy.ExecutePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExecutePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionExecutePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Policy.ExecutePolicyError,
      },
      options,
    );
  }
}

export namespace Policy {
  export type DeletePolicyRequest = {
    body2: ActionDeletePolicyRequest;
  };

  export class DeletePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribePoliciesRequest = {
    body2: ActionDescribePoliciesRequest;
  };

  export class DescribePoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExecutePolicyRequest = {
    body2: ActionExecutePolicyRequest;
  };

  export class ExecutePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecutePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
