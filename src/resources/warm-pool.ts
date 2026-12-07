import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteWarmPoolRequestSchema,
  type ActionDeleteWarmPoolRequest,
} from "../models/action-delete-warm-pool-request.js";
import {
  actionDescribeWarmPoolRequestSchema,
  type ActionDescribeWarmPoolRequest,
} from "../models/action-describe-warm-pool-request.js";
import {
  actionPutWarmPoolRequestSchema,
  type ActionPutWarmPoolRequest,
} from "../models/action-put-warm-pool-request.js";
import type { Servers } from "../servers.js";

export class WarmPool {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Warm Pool
   *
   * @remarks
   * Deletes the warm pool for the specified Auto Scaling group. For more information, see Warm
   * pools for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link WarmPool.DeleteWarmPoolError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteWarmPool(
    request: WarmPool.DeleteWarmPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WarmPool.DeleteWarmPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteWarmPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteWarmPoolRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: WarmPool.DeleteWarmPoolError,
      },
      options,
    );
  }

  /**
   * Describe Warm Pool
   *
   * @remarks
   * Gets information about a warm pool and its instances. For more information, see Warm pools for
   * Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link WarmPool.DescribeWarmPoolError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeWarmPool(
    request: WarmPool.DescribeWarmPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WarmPool.DescribeWarmPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeWarmPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeWarmPoolRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: WarmPool.DescribeWarmPoolError,
      },
      options,
    );
  }

  /**
   * Put Warm Pool
   *
   * @remarks
   * Creates or updates a warm pool for the specified Auto Scaling group. A warm pool is a pool of
   * pre-initialized EC2 instances that sits alongside the Auto Scaling group. Whenever your
   * application needs to scale out, the Auto Scaling group can draw on the warm pool to meet its
   * new desired capacity. This operation must be called from the Region in which the Auto Scaling
   * group was created. You can view the instances in the warm pool using the DescribeWarmPool API
   * call. If you are no longer using a warm pool, you can delete it by calling the DeleteWarmPool
   * API. For more information, see Warm pools for Amazon EC2 Auto Scaling in the Amazon EC2 Auto
   * Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link WarmPool.PutWarmPoolError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putWarmPool(
    request: WarmPool.PutWarmPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, WarmPool.PutWarmPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutWarmPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutWarmPoolRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: WarmPool.PutWarmPoolError,
      },
      options,
    );
  }
}

export namespace WarmPool {
  export type DeleteWarmPoolRequest = {
    body2: ActionDeleteWarmPoolRequest;
  };

  export class DeleteWarmPoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWarmPoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeWarmPoolRequest = {
    body2: ActionDescribeWarmPoolRequest;
  };

  export class DescribeWarmPoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWarmPoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutWarmPoolRequest = {
    body2: ActionPutWarmPoolRequest;
  };

  export class PutWarmPoolError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutWarmPoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
