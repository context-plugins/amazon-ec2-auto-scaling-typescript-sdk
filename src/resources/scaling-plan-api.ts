import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAutoScalingScalingPlanApiSchema,
  type XAmzTargetAutoScalingScalingPlanApi,
} from "../models/xamz-target-auto-scaling-scaling-plan-api.js";
import {
  xAmzTargetDeleteScalingPlanSchema,
  type XAmzTargetDeleteScalingPlan,
} from "../models/xamz-target-delete-scaling-plan.js";
import {
  xAmzTargetDescribeScalingPlansSchema,
  type XAmzTargetDescribeScalingPlans,
} from "../models/xamz-target-describe-scaling-plans.js";
import {
  xAmzTargetUpdateScalingPlanSchema,
  type XAmzTargetUpdateScalingPlan,
} from "../models/xamz-target-update-scaling-plan.js";
import type { Servers } from "../servers.js";

export class ScalingPlanApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Scaling Plan
   *
   * @remarks
   * Creates a scaling plan.
   *
   * @returns Success
   *
   * @throws {@link ScalingPlanApi.CreateScalingPlanError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createScalingPlan(
    request: ScalingPlanApi.CreateScalingPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScalingPlanApi.CreateScalingPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateScalingPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAutoScalingScalingPlanApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScalingPlanApi.CreateScalingPlanError,
      },
      options,
    );
  }

  /**
   * Delete Scaling Plan
   *
   * @remarks
   * Deletes the specified scaling plan. Deleting a scaling plan deletes the underlying
   * ScalingInstruction for all of the scalable resources that are covered by the plan. If the plan
   * has launched resources or has scaling activities in progress, you must delete those resources
   * separately.
   *
   * @returns Success
   *
   * @throws {@link ScalingPlanApi.DeleteScalingPlanError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteScalingPlan(
    request: ScalingPlanApi.DeleteScalingPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScalingPlanApi.DeleteScalingPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteScalingPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteScalingPlanSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScalingPlanApi.DeleteScalingPlanError,
      },
      options,
    );
  }

  /**
   * Describe Scaling Plans
   *
   * @remarks
   * Describes one or more of your scaling plans.
   *
   * @returns Success
   *
   * @throws {@link ScalingPlanApi.DescribeScalingPlansError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScalingPlans(
    request: ScalingPlanApi.DescribeScalingPlansRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScalingPlanApi.DescribeScalingPlansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeScalingPlans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeScalingPlansSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScalingPlanApi.DescribeScalingPlansError,
      },
      options,
    );
  }

  /**
   * Update Scaling Plan
   *
   * @remarks
   * Updates the specified scaling plan. You cannot update a scaling plan if it is in the process of
   * being created, updated, or deleted.
   *
   * @returns Success
   *
   * @throws {@link ScalingPlanApi.UpdateScalingPlanError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateScalingPlan(
    request: ScalingPlanApi.UpdateScalingPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScalingPlanApi.UpdateScalingPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateScalingPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateScalingPlanSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScalingPlanApi.UpdateScalingPlanError,
      },
      options,
    );
  }
}

export namespace ScalingPlanApi {
  export type CreateScalingPlanRequestParams = {
    xAmzTarget: XAmzTargetAutoScalingScalingPlanApi;
  };

  export class CreateScalingPlanError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateScalingPlanError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScalingPlanRequestParams = {
    xAmzTarget: XAmzTargetDeleteScalingPlan;
  };

  export class DeleteScalingPlanError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScalingPlanError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScalingPlansRequestParams = {
    xAmzTarget: XAmzTargetDescribeScalingPlans;
  };

  export class DescribeScalingPlansError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScalingPlansError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateScalingPlanRequestParams = {
    xAmzTarget: XAmzTargetUpdateScalingPlan;
  };

  export class UpdateScalingPlanError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScalingPlanError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
