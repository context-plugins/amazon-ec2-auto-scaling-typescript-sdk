import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachTrafficSourcesRequestSchema,
  type ActionAttachTrafficSourcesRequest,
} from "../models/action-attach-traffic-sources-request.js";
import {
  actionDescribeTrafficSourcesRequestSchema,
  type ActionDescribeTrafficSourcesRequest,
} from "../models/action-describe-traffic-sources-request.js";
import {
  actionDetachTrafficSourcesRequestSchema,
  type ActionDetachTrafficSourcesRequest,
} from "../models/action-detach-traffic-sources-request.js";
import type { Servers } from "../servers.js";

export class TrafficSource {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Traffic Sources
   *
   * @remarks
   * Attaches one or more traffic sources to the specified Auto Scaling group. You can use any of
   * the following as traffic sources for an Auto Scaling group: Application Load Balancer Classic
   * Load Balancer Gateway Load Balancer Network Load Balancer VPC Lattice This operation is
   * additive and does not detach existing traffic sources from the Auto Scaling group. After the
   * operation completes, use the DescribeTrafficSources API to return details about the state of
   * the attachments between traffic sources and your Auto Scaling group. To detach a traffic source
   * from the Auto Scaling group, call the DetachTrafficSources API.
   *
   * @returns Success
   *
   * @throws {@link TrafficSource.AttachTrafficSourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachTrafficSources(
    request: TrafficSource.AttachTrafficSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrafficSource.AttachTrafficSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachTrafficSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachTrafficSourcesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrafficSource.AttachTrafficSourcesError,
      },
      options,
    );
  }

  /**
   * Describe Traffic Sources
   *
   * @remarks
   * Gets information about the traffic sources for the specified Auto Scaling group. You can
   * optionally provide a traffic source type. If you provide a traffic source type, then the
   * results only include that traffic source type. If you do not provide a traffic source type,
   * then the results include all the traffic sources for the specified Auto Scaling group.
   *
   * @returns Success
   *
   * @throws {@link TrafficSource.DescribeTrafficSourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTrafficSources(
    request: TrafficSource.DescribeTrafficSourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrafficSource.DescribeTrafficSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrafficSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTrafficSourcesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrafficSource.DescribeTrafficSourcesError,
      },
      options,
    );
  }

  /**
   * Detach Traffic Sources
   *
   * @remarks
   * Detaches one or more traffic sources from the specified Auto Scaling group. When you detach a
   * traffic source, it enters the Removing state while deregistering the instances in the group.
   * When all instances are deregistered, then you can no longer describe the traffic source using
   * the DescribeTrafficSources API call. The instances continue to run.
   *
   * @returns Success
   *
   * @throws {@link TrafficSource.DetachTrafficSourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachTrafficSources(
    request: TrafficSource.DetachTrafficSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrafficSource.DetachTrafficSourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachTrafficSources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachTrafficSourcesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrafficSource.DetachTrafficSourcesError,
      },
      options,
    );
  }
}

export namespace TrafficSource {
  export type AttachTrafficSourcesRequest = {
    body2: ActionAttachTrafficSourcesRequest;
  };

  export class AttachTrafficSourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachTrafficSourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrafficSourcesRequestParams = {
    body2: ActionDescribeTrafficSourcesRequest;
  };

  export class DescribeTrafficSourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrafficSourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachTrafficSourcesRequest = {
    body2: ActionDetachTrafficSourcesRequest;
  };

  export class DetachTrafficSourcesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachTrafficSourcesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
