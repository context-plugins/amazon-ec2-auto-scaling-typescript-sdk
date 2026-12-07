import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachLoadBalancersRequestSchema,
  type ActionAttachLoadBalancersRequest,
} from "../models/action-attach-load-balancers-request.js";
import {
  actionDescribeLoadBalancersRequestSchema,
  type ActionDescribeLoadBalancersRequest,
} from "../models/action-describe-load-balancers-request.js";
import {
  actionDetachLoadBalancersRequestSchema,
  type ActionDetachLoadBalancersRequest,
} from "../models/action-detach-load-balancers-request.js";
import type { Servers } from "../servers.js";

export class LoadBalancer {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Load Balancers
   *
   * @remarks
   * This API operation is superseded by AttachTrafficSources, which can attach multiple traffic
   * sources types. We recommend using AttachTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support AttachLoadBalancers. You can use both the original
   * AttachLoadBalancers API operation and AttachTrafficSources on the same Auto Scaling group.
   * Attaches one or more Classic Load Balancers to the specified Auto Scaling group. Amazon EC2
   * Auto Scaling registers the running instances with these Classic Load Balancers. To describe the
   * load balancers for an Auto Scaling group, call the DescribeLoadBalancers API. To detach a load
   * balancer from the Auto Scaling group, call the DetachLoadBalancers API. This operation is
   * additive and does not detach existing Classic Load Balancers or target groups from the Auto
   * Scaling group. For more information, see Use Elastic Load Balancing to distribute traffic
   * across the instances in your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancer.AttachLoadBalancersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachLoadBalancers(
    request: LoadBalancer.AttachLoadBalancersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancer.AttachLoadBalancersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachLoadBalancers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachLoadBalancersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancer.AttachLoadBalancersError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancers
   *
   * @remarks
   * This API operation is superseded by DescribeTrafficSources, which can describe multiple traffic
   * sources types. We recommend using DescribeTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support DescribeLoadBalancers. You can use both the original
   * DescribeLoadBalancers API operation and DescribeTrafficSources on the same Auto Scaling group.
   * Gets information about the load balancers for the specified Auto Scaling group. This operation
   * describes only Classic Load Balancers. If you have Application Load Balancers, Network Load
   * Balancers, or Gateway Load Balancers, use the DescribeLoadBalancerTargetGroups API instead. To
   * determine the attachment status of the load balancer, use the State element in the response.
   * When you attach a load balancer to an Auto Scaling group, the initial State value is Adding.
   * The state transitions to Added after all Auto Scaling instances are registered with the load
   * balancer. If Elastic Load Balancing health checks are enabled for the Auto Scaling group, the
   * state transitions to InService after at least one Auto Scaling instance passes the health
   * check. When the load balancer is in the InService state, Amazon EC2 Auto Scali
   *
   * @returns Success
   *
   * @throws {@link LoadBalancer.DescribeLoadBalancersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLoadBalancers(
    request: LoadBalancer.DescribeLoadBalancersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancer.DescribeLoadBalancersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLoadBalancersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancer.DescribeLoadBalancersError,
      },
      options,
    );
  }

  /**
   * Detach Load Balancers
   *
   * @remarks
   * This API operation is superseded by DetachTrafficSources, which can detach multiple traffic
   * sources types. We recommend using DetachTrafficSources to simplify how you manage traffic
   * sources. However, we continue to support DetachLoadBalancers. You can use both the original
   * DetachLoadBalancers API operation and DetachTrafficSources on the same Auto Scaling group.
   * Detaches one or more Classic Load Balancers from the specified Auto Scaling group. This
   * operation detaches only Classic Load Balancers. If you have Application Load Balancers, Network
   * Load Balancers, or Gateway Load Balancers, use the DetachLoadBalancerTargetGroups API instead.
   * When you detach a load balancer, it enters the Removing state while deregistering the instances
   * in the group. When all instances are deregistered, then you can no longer describe the load
   * balancer using the DescribeLoadBalancers API call. The instances remain running.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancer.DetachLoadBalancersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachLoadBalancers(
    request: LoadBalancer.DetachLoadBalancersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancer.DetachLoadBalancersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachLoadBalancers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachLoadBalancersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancer.DetachLoadBalancersError,
      },
      options,
    );
  }
}

export namespace LoadBalancer {
  export type AttachLoadBalancersRequest = {
    body2: ActionAttachLoadBalancersRequest;
  };

  export class AttachLoadBalancersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachLoadBalancersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancersRequestParams = {
    body2: ActionDescribeLoadBalancersRequest;
  };

  export class DescribeLoadBalancersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachLoadBalancersRequest = {
    body2: ActionDetachLoadBalancersRequest;
  };

  export class DetachLoadBalancersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachLoadBalancersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
