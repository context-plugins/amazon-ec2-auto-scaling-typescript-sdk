import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeleteNotificationConfigurationRequestSchema,
  type ActionDeleteNotificationConfigurationRequest,
} from "../models/action-delete-notification-configuration-request.js";
import {
  actionDescribeNotificationConfigurationsRequestSchema,
  type ActionDescribeNotificationConfigurationsRequest,
} from "../models/action-describe-notification-configurations-request.js";
import {
  actionPutNotificationConfigurationRequestSchema,
  type ActionPutNotificationConfigurationRequest,
} from "../models/action-put-notification-configuration-request.js";
import type { Servers } from "../servers.js";

export class NotificationConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Notification Configuration
   *
   * @remarks
   * Deletes the specified notification.
   *
   * @returns Success
   *
   * @throws {@link NotificationConfigurationApi.DeleteNotificationConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteNotificationConfiguration(
    request: NotificationConfigurationApi.DeleteNotificationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationConfigurationApi.DeleteNotificationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteNotificationConfiguration"),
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
              schema: actionDeleteNotificationConfigurationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationConfigurationApi.DeleteNotificationConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Notification Configurations
   *
   * @remarks
   * Gets information about the Amazon SNS notifications that are configured for one or more Auto
   * Scaling groups.
   *
   * @returns Success
   *
   * @throws {@link NotificationConfigurationApi.DescribeNotificationConfigurationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeNotificationConfigurations(
    request: NotificationConfigurationApi.DescribeNotificationConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationConfigurationApi.DescribeNotificationConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeNotificationConfigurations"),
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
              schema: actionDescribeNotificationConfigurationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationConfigurationApi.DescribeNotificationConfigurationsError,
      },
      options,
    );
  }

  /**
   * Put Notification Configuration
   *
   * @remarks
   * Configures an Auto Scaling group to send notifications when specified events take place.
   * Subscribers to the specified topic can have messages delivered to an endpoint such as a web
   * server or an email address. This configuration overwrites any existing configuration. For more
   * information, see Amazon SNS notification options for Amazon EC2 Auto Scaling in the Amazon EC2
   * Auto Scaling User Guide. If you exceed your maximum limit of SNS topics, which is 10 per Auto
   * Scaling group, the call fails.
   *
   * @returns Success
   *
   * @throws {@link NotificationConfigurationApi.PutNotificationConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putNotificationConfiguration(
    request: NotificationConfigurationApi.PutNotificationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, NotificationConfigurationApi.PutNotificationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutNotificationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPutNotificationConfigurationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: NotificationConfigurationApi.PutNotificationConfigurationError,
      },
      options,
    );
  }
}

export namespace NotificationConfigurationApi {
  export type DeleteNotificationConfigurationRequest = {
    body2: ActionDeleteNotificationConfigurationRequest;
  };

  export class DeleteNotificationConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotificationConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeNotificationConfigurationsRequest = {
    body2: ActionDescribeNotificationConfigurationsRequest;
  };

  export class DescribeNotificationConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNotificationConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutNotificationConfigurationRequest = {
    body2: ActionPutNotificationConfigurationRequest;
  };

  export class PutNotificationConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutNotificationConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
