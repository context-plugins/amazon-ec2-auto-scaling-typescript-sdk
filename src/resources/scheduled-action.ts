import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionBatchDeleteScheduledActionRequestSchema,
  type ActionBatchDeleteScheduledActionRequest,
} from "../models/action-batch-delete-scheduled-action-request.js";
import {
  actionDeleteScheduledActionRequestSchema,
  type ActionDeleteScheduledActionRequest,
} from "../models/action-delete-scheduled-action-request.js";
import {
  actionDescribeScheduledActionsRequestSchema,
  type ActionDescribeScheduledActionsRequest,
} from "../models/action-describe-scheduled-actions-request.js";
import type { Servers } from "../servers.js";

export class ScheduledAction {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Delete Scheduled Action
   *
   * @remarks
   * Deletes one or more scheduled actions for the specified Auto Scaling group.
   *
   * @returns Success
   *
   * @throws {@link ScheduledAction.BatchDeleteScheduledActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDeleteScheduledAction(
    request: ScheduledAction.BatchDeleteScheduledActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledAction.BatchDeleteScheduledActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=BatchDeleteScheduledAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionBatchDeleteScheduledActionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledAction.BatchDeleteScheduledActionError,
      },
      options,
    );
  }

  /**
   * Delete Scheduled Action
   *
   * @remarks
   * Deletes the specified scheduled action.
   *
   * @returns Success
   *
   * @throws {@link ScheduledAction.DeleteScheduledActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteScheduledAction(
    request: ScheduledAction.DeleteScheduledActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledAction.DeleteScheduledActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteScheduledAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteScheduledActionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledAction.DeleteScheduledActionError,
      },
      options,
    );
  }

  /**
   * Describe Scheduled Actions
   *
   * @remarks
   * Gets information about the scheduled actions that haven't run or that have not reached their
   * end time. To describe the scaling activities for scheduled actions that have already run, call
   * the DescribeScalingActivities API.
   *
   * @returns Success
   *
   * @throws {@link ScheduledAction.DescribeScheduledActionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScheduledActions(
    request: ScheduledAction.DescribeScheduledActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledAction.DescribeScheduledActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeScheduledActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeScheduledActionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledAction.DescribeScheduledActionsError,
      },
      options,
    );
  }
}

export namespace ScheduledAction {
  export type BatchDeleteScheduledActionRequest = {
    body2: ActionBatchDeleteScheduledActionRequest;
  };

  export class BatchDeleteScheduledActionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteScheduledActionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScheduledActionRequest = {
    body2: ActionDeleteScheduledActionRequest;
  };

  export class DeleteScheduledActionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduledActionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScheduledActionsRequest = {
    body2: ActionDescribeScheduledActionsRequest;
  };

  export class DescribeScheduledActionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScheduledActionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
