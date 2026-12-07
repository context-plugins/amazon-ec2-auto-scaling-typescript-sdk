import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteLifecycleHookRequestSchema,
  type ActionDeleteLifecycleHookRequest,
} from "../models/action-delete-lifecycle-hook-request.js";
import {
  actionDescribeLifecycleHooksRequestSchema,
  type ActionDescribeLifecycleHooksRequest,
} from "../models/action-describe-lifecycle-hooks-request.js";
import {
  actionPutLifecycleHookRequestSchema,
  type ActionPutLifecycleHookRequest,
} from "../models/action-put-lifecycle-hook-request.js";
import type { Servers } from "../servers.js";

export class LifecycleHookApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Lifecycle Hook
   *
   * @remarks
   * Deletes the specified lifecycle hook. If there are any outstanding lifecycle actions, they are
   * completed first (ABANDON for launching instances, CONTINUE for terminating instances).
   *
   * @returns Success
   *
   * @throws {@link LifecycleHookApi.DeleteLifecycleHookError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLifecycleHook(
    request: LifecycleHookApi.DeleteLifecycleHookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecycleHookApi.DeleteLifecycleHookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLifecycleHook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteLifecycleHookRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecycleHookApi.DeleteLifecycleHookError,
      },
      options,
    );
  }

  /**
   * Describe Lifecycle Hooks
   *
   * @remarks
   * Gets information about the lifecycle hooks for the specified Auto Scaling group.
   *
   * @returns Success
   *
   * @throws {@link LifecycleHookApi.DescribeLifecycleHooksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLifecycleHooks(
    request: LifecycleHookApi.DescribeLifecycleHooksRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecycleHookApi.DescribeLifecycleHooksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLifecycleHooks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLifecycleHooksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecycleHookApi.DescribeLifecycleHooksError,
      },
      options,
    );
  }

  /**
   * Put Lifecycle Hook
   *
   * @remarks
   * Creates or updates a lifecycle hook for the specified Auto Scaling group. Lifecycle hooks let
   * you create solutions that are aware of events in the Auto Scaling instance lifecycle, and then
   * perform a custom action on instances when the corresponding lifecycle event occurs. This step
   * is a part of the procedure for adding a lifecycle hook to an Auto Scaling group: (Optional)
   * Create a launch template or launch configuration with a user data script that runs while an
   * instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda function and a
   * rule that allows Amazon EventBridge to invoke your Lambda function when an instance is put into
   * a wait state due to a lifecycle hook. (Optional) Create a notification target and an IAM role.
   * The target can be either an Amazon SQS queue or an Amazon SNS topic. The role allows Amazon EC2
   * Auto Scaling to publish lifecycle notifications to the target. Create the lifecycle hook.
   * Specify whether the hook is used when the instances launch or terminate. If you need more time,
   * record the lifecycle action heartbeat to keep the instance in a wait state using the
   * RecordLifecycleActionHeartbeat API call. If you finish before the timeout period
   *
   * @returns Success
   *
   * @throws {@link LifecycleHookApi.PutLifecycleHookError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putLifecycleHook(
    request: LifecycleHookApi.PutLifecycleHookRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecycleHookApi.PutLifecycleHookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutLifecycleHook"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutLifecycleHookRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecycleHookApi.PutLifecycleHookError,
      },
      options,
    );
  }
}

export namespace LifecycleHookApi {
  export type DeleteLifecycleHookRequest = {
    body2: ActionDeleteLifecycleHookRequest;
  };

  export class DeleteLifecycleHookError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLifecycleHookError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLifecycleHooksRequest = {
    body2: ActionDescribeLifecycleHooksRequest;
  };

  export class DescribeLifecycleHooksError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLifecycleHooksError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutLifecycleHookRequest = {
    body2: ActionPutLifecycleHookRequest;
  };

  export class PutLifecycleHookError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutLifecycleHookError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
