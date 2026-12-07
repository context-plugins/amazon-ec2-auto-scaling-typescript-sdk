import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateAutoScalingGroupRequestSchema,
  type ActionCreateAutoScalingGroupRequest,
} from "../models/action-create-auto-scaling-group-request.js";
import {
  actionDeleteAutoScalingGroupRequestSchema,
  type ActionDeleteAutoScalingGroupRequest,
} from "../models/action-delete-auto-scaling-group-request.js";
import {
  actionDescribeAutoScalingGroupsRequestSchema,
  type ActionDescribeAutoScalingGroupsRequest,
} from "../models/action-describe-auto-scaling-groups-request.js";
import {
  actionUpdateAutoScalingGroupRequestSchema,
  type ActionUpdateAutoScalingGroupRequest,
} from "../models/action-update-auto-scaling-group-request.js";
import type { Servers } from "../servers.js";

export class AutoScalingGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Auto Scaling Group
   *
   * @remarks
   * We strongly recommend using a launch template when calling this operation to ensure full
   * functionality for Amazon EC2 Auto Scaling and Amazon EC2. Creates an Auto Scaling group with
   * the specified name and attributes. If you exceed your maximum limit of Auto Scaling groups, the
   * call fails. To query this limit, call the DescribeAccountLimits API. For information about
   * updating this limit, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User
   * Guide. If you're new to Amazon EC2 Auto Scaling, see the introductory tutorials in Get started
   * with Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. Every Auto Scaling
   * group has three size properties (DesiredCapacity, MaxSize, and MinSize). Usually, you set these
   * sizes based on a specific number of instances. However, if you configure a mixed instances
   * policy that defines weights for the instance types, you must specify these sizes with the same
   * units that you use for weighting instances.
   *
   * @returns Success
   *
   * @throws {@link AutoScalingGroupApi.CreateAutoScalingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAutoScalingGroup(
    request: AutoScalingGroupApi.CreateAutoScalingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutoScalingGroupApi.CreateAutoScalingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateAutoScalingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateAutoScalingGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutoScalingGroupApi.CreateAutoScalingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Auto Scaling Group
   *
   * @remarks
   * Deletes the specified Auto Scaling group. If the group has instances or scaling activities in
   * progress, you must specify the option to force the deletion in order for it to succeed. The
   * force delete operation will also terminate the EC2 instances. If the group has a warm pool, the
   * force delete option also deletes the warm pool. To remove instances from the Auto Scaling group
   * before deleting it, call the DetachInstances API with the list of instances and the option to
   * decrement the desired capacity. This ensures that Amazon EC2 Auto Scaling does not launch
   * replacement instances. To terminate all instances before deleting the Auto Scaling group, call
   * the UpdateAutoScalingGroup API and set the minimum size and desired capacity of the Auto
   * Scaling group to zero. If the group has scaling policies, deleting the group deletes the
   * policies, the underlying alarm actions, and any alarm that no longer has an associated action.
   * For more information, see Delete your Auto Scaling infrastructure in the Amazon EC2 Auto
   * Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link AutoScalingGroupApi.DeleteAutoScalingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAutoScalingGroup(
    request: AutoScalingGroupApi.DeleteAutoScalingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutoScalingGroupApi.DeleteAutoScalingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteAutoScalingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteAutoScalingGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutoScalingGroupApi.DeleteAutoScalingGroupError,
      },
      options,
    );
  }

  /**
   * Describe Auto Scaling Groups
   *
   * @remarks
   * Gets information about the Auto Scaling groups in the account and Region. If you specify Auto
   * Scaling group names, the output includes information for only the specified Auto Scaling
   * groups. If you specify filters, the output includes information for only those Auto Scaling
   * groups that meet the filter criteria. If you do not specify group names or filters, the output
   * includes information for all Auto Scaling groups. This operation also returns information about
   * instances in Auto Scaling groups. To retrieve information about the instances in a warm pool,
   * you must call the DescribeWarmPool API.
   *
   * @returns Success
   *
   * @throws {@link AutoScalingGroupApi.DescribeAutoScalingGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAutoScalingGroups(
    request: AutoScalingGroupApi.DescribeAutoScalingGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutoScalingGroupApi.DescribeAutoScalingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAutoScalingGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAutoScalingGroupsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutoScalingGroupApi.DescribeAutoScalingGroupsError,
      },
      options,
    );
  }

  /**
   * Update Auto Scaling Group
   *
   * @remarks
   * We strongly recommend that all Auto Scaling groups use launch templates to ensure full
   * functionality for Amazon EC2 Auto Scaling and Amazon EC2. Updates the configuration for the
   * specified Auto Scaling group. To update an Auto Scaling group, specify the name of the group
   * and the property that you want to change. Any properties that you don't specify are not changed
   * by this update request. The new settings take effect on any scaling activities after this call
   * returns. If you associate a new launch configuration or template with an Auto Scaling group,
   * all new instances will get the updated configuration. Existing instances continue to run with
   * the configuration that they were originally launched with. When you update a group to specify a
   * mixed instances policy instead of a launch configuration or template, existing instances may be
   * replaced to match the new purchasing options that you specified in the policy. For example, if
   * the group currently has 100% On-Demand capacity and the policy specifies 50% Spot capacity,
   * this means that half of your instances will be gradually terminated and relaunched as Spot
   * Instances. When replacing instances, Amazon EC2 Auto Scaling launches new instan
   *
   * @returns Success
   *
   * @throws {@link AutoScalingGroupApi.UpdateAutoScalingGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAutoScalingGroup(
    request: AutoScalingGroupApi.UpdateAutoScalingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AutoScalingGroupApi.UpdateAutoScalingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateAutoScalingGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateAutoScalingGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AutoScalingGroupApi.UpdateAutoScalingGroupError,
      },
      options,
    );
  }
}

export namespace AutoScalingGroupApi {
  export type CreateAutoScalingGroupRequest = {
    body2: ActionCreateAutoScalingGroupRequest;
  };

  export class CreateAutoScalingGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAutoScalingGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAutoScalingGroupRequest = {
    body2: ActionDeleteAutoScalingGroupRequest;
  };

  export class DeleteAutoScalingGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutoScalingGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAutoScalingGroupsRequest = {
    body2: ActionDescribeAutoScalingGroupsRequest;
  };

  export class DescribeAutoScalingGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAutoScalingGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAutoScalingGroupRequest = {
    body2: ActionUpdateAutoScalingGroupRequest;
  };

  export class UpdateAutoScalingGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAutoScalingGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
