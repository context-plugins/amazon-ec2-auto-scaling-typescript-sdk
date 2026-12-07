import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachLoadBalancerTargetGroupsRequestSchema,
  type ActionAttachLoadBalancerTargetGroupsRequest,
} from "../models/action-attach-load-balancer-target-groups-request.js";
import {
  actionDescribeLoadBalancerTargetGroupsRequestSchema,
  type ActionDescribeLoadBalancerTargetGroupsRequest,
} from "../models/action-describe-load-balancer-target-groups-request.js";
import {
  actionDetachLoadBalancerTargetGroupsRequestSchema,
  type ActionDetachLoadBalancerTargetGroupsRequest,
} from "../models/action-detach-load-balancer-target-groups-request.js";
import type { Servers } from "../servers.js";

export class LoadBalancerTargetGroup {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Load Balancer Target Groups
   *
   * @remarks
   * This API operation is superseded by AttachTrafficSources, which can attach multiple traffic
   * sources types. We recommend using AttachTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support AttachLoadBalancerTargetGroups. You can use both the
   * original AttachLoadBalancerTargetGroups API operation and AttachTrafficSources on the same Auto
   * Scaling group. Attaches one or more target groups to the specified Auto Scaling group. This
   * operation is used with the following load balancer types: Application Load Balancer - Operates
   * at the application layer (layer 7) and supports HTTP and HTTPS. Network Load Balancer -
   * Operates at the transport layer (layer 4) and supports TCP, TLS, and UDP. Gateway Load Balancer
   * - Operates at the network layer (layer 3). To describe the target groups for an Auto Scaling
   * group, call the DescribeLoadBalancerTargetGroups API. To detach the target group from the Auto
   * Scaling group, call the DetachLoadBalancerTargetGroups API. This operation is additive and does
   * not detach existing target groups or Classic Load Balancers from the Auto Scaling group. For
   * more information, see Use Elastic Load Balancing to distribute traffic across th
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachLoadBalancerTargetGroups(
    request: LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachLoadBalancerTargetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAttachLoadBalancerTargetGroupsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerTargetGroup.AttachLoadBalancerTargetGroupsError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancer Target Groups
   *
   * @remarks
   * This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic
   * sources types. We recommend using DetachTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support DescribeLoadBalancerTargetGroups. You can use both the
   * original DescribeLoadBalancerTargetGroups API operation and DescribeTrafficSources on the same
   * Auto Scaling group. Gets information about the Elastic Load Balancing target groups for the
   * specified Auto Scaling group. To determine the attachment status of the target group, use the
   * State element in the response. When you attach a target group to an Auto Scaling group, the
   * initial State value is Adding. The state transitions to Added after all Auto Scaling instances
   * are registered with the target group. If Elastic Load Balancing health checks are enabled for
   * the Auto Scaling group, the state transitions to InService after at least one Auto Scaling
   * instance passes the health check. When the target group is in the InService state, Amazon EC2
   * Auto Scaling can terminate and replace any instances that are reported as unhealthy. If no
   * registered instances pass the health checks, the target group doesn't enter the
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLoadBalancerTargetGroups(
    request: LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancerTargetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeLoadBalancerTargetGroupsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerTargetGroup.DescribeLoadBalancerTargetGroupsError,
      },
      options,
    );
  }

  /**
   * Detach Load Balancer Target Groups
   *
   * @remarks
   * This API operation is superseded by DetachTrafficSources, which can detach multiple traffic
   * sources types. We recommend using DetachTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support DetachLoadBalancerTargetGroups. You can use both the
   * original DetachLoadBalancerTargetGroups API operation and DetachTrafficSources on the same Auto
   * Scaling group. Detaches one or more target groups from the specified Auto Scaling group. When
   * you detach a target group, it enters the Removing state while deregistering the instances in
   * the group. When all instances are deregistered, then you can no longer describe the target
   * group using the DescribeLoadBalancerTargetGroups API call. The instances remain running. You
   * can use this operation to detach target groups that were attached by using
   * AttachLoadBalancerTargetGroups, but not for target groups that were attached by using
   * AttachTrafficSources.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachLoadBalancerTargetGroups(
    request: LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachLoadBalancerTargetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDetachLoadBalancerTargetGroupsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerTargetGroup.DetachLoadBalancerTargetGroupsError,
      },
      options,
    );
  }
}

export namespace LoadBalancerTargetGroup {
  export type AttachLoadBalancerTargetGroupsRequest = {
    body2: ActionAttachLoadBalancerTargetGroupsRequest;
  };

  export class AttachLoadBalancerTargetGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachLoadBalancerTargetGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancerTargetGroupsRequestParams = {
    body2: ActionDescribeLoadBalancerTargetGroupsRequest;
  };

  export class DescribeLoadBalancerTargetGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancerTargetGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachLoadBalancerTargetGroupsRequest = {
    body2: ActionDetachLoadBalancerTargetGroupsRequest;
  };

  export class DetachLoadBalancerTargetGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachLoadBalancerTargetGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
