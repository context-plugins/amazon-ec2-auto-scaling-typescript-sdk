import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLaunchConfigurationRequestSchema,
  type ActionCreateLaunchConfigurationRequest,
} from "../models/action-create-launch-configuration-request.js";
import {
  actionDeleteLaunchConfigurationRequestSchema,
  type ActionDeleteLaunchConfigurationRequest,
} from "../models/action-delete-launch-configuration-request.js";
import {
  actionDescribeLaunchConfigurationsRequestSchema,
  type ActionDescribeLaunchConfigurationsRequest,
} from "../models/action-describe-launch-configurations-request.js";
import type { Servers } from "../servers.js";

export class LaunchConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Launch Configuration
   *
   * @remarks
   * Creates a launch configuration. If you exceed your maximum limit of launch configurations, the
   * call fails. To query this limit, call the DescribeAccountLimits API. For information about
   * updating this limit, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User
   * Guide. For more information, see Launch configurations in the Amazon EC2 Auto Scaling User
   * Guide. Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group
   * using either a launch template or a launch configuration. We strongly recommend that you do not
   * use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling
   * or Amazon EC2. For information about using launch templates, see Launch templates in the Amazon
   * EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link LaunchConfigurationApi.CreateLaunchConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLaunchConfiguration(
    request: LaunchConfigurationApi.CreateLaunchConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LaunchConfigurationApi.CreateLaunchConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLaunchConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLaunchConfigurationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LaunchConfigurationApi.CreateLaunchConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Launch Configuration
   *
   * @remarks
   * Deletes the specified launch configuration. The launch configuration must not be attached to an
   * Auto Scaling group. When this call completes, the launch configuration is no longer available
   * for use.
   *
   * @returns Success
   *
   * @throws {@link LaunchConfigurationApi.DeleteLaunchConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLaunchConfiguration(
    request: LaunchConfigurationApi.DeleteLaunchConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LaunchConfigurationApi.DeleteLaunchConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLaunchConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteLaunchConfigurationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LaunchConfigurationApi.DeleteLaunchConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Launch Configurations
   *
   * @remarks
   * Gets information about the launch configurations in the account and Region.
   *
   * @returns Success
   *
   * @throws {@link LaunchConfigurationApi.DescribeLaunchConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLaunchConfigurations(
    request: LaunchConfigurationApi.DescribeLaunchConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LaunchConfigurationApi.DescribeLaunchConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLaunchConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeLaunchConfigurationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LaunchConfigurationApi.DescribeLaunchConfigurationsError,
      },
      options,
    );
  }
}

export namespace LaunchConfigurationApi {
  export type CreateLaunchConfigurationRequest = {
    body2: ActionCreateLaunchConfigurationRequest;
  };

  export class CreateLaunchConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLaunchConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLaunchConfigurationRequest = {
    body2: ActionDeleteLaunchConfigurationRequest;
  };

  export class DeleteLaunchConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLaunchConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLaunchConfigurationsRequest = {
    body2: ActionDescribeLaunchConfigurationsRequest;
  };

  export class DescribeLaunchConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLaunchConfigurationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
