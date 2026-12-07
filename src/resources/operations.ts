import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachInstancesRequestSchema,
  type ActionAttachInstancesRequest,
} from "../models/action-attach-instances-request.js";
import {
  actionBatchPutScheduledUpdateGroupActionRequestSchema,
  type ActionBatchPutScheduledUpdateGroupActionRequest,
} from "../models/action-batch-put-scheduled-update-group-action-request.js";
import {
  actionCancelInstanceRefreshRequestSchema,
  type ActionCancelInstanceRefreshRequest,
} from "../models/action-cancel-instance-refresh-request.js";
import {
  actionCompleteLifecycleActionRequestSchema,
  type ActionCompleteLifecycleActionRequest,
} from "../models/action-complete-lifecycle-action-request.js";
import {
  actionCreateOrUpdateTagsRequestSchema,
  type ActionCreateOrUpdateTagsRequest,
} from "../models/action-create-or-update-tags-request.js";
import {
  actionDeleteTagsRequestSchema,
  type ActionDeleteTagsRequest,
} from "../models/action-delete-tags-request.js";
import {
  actionDescribeAccountLimitsRequestSchema,
  type ActionDescribeAccountLimitsRequest,
} from "../models/action-describe-account-limits-request.js";
import {
  actionDescribeAccountSettingsRequestSchema,
  type ActionDescribeAccountSettingsRequest,
} from "../models/action-describe-account-settings-request.js";
import {
  actionDescribeAdjustmentTypesRequestSchema,
  type ActionDescribeAdjustmentTypesRequest,
} from "../models/action-describe-adjustment-types-request.js";
import {
  actionDescribeAutoScalingInstancesRequestSchema,
  type ActionDescribeAutoScalingInstancesRequest,
} from "../models/action-describe-auto-scaling-instances-request.js";
import {
  actionDescribeAutoScalingNotificationTypesRequestSchema,
  type ActionDescribeAutoScalingNotificationTypesRequest,
} from "../models/action-describe-auto-scaling-notification-types-request.js";
import {
  actionDescribeInstanceRefreshesRequestSchema,
  type ActionDescribeInstanceRefreshesRequest,
} from "../models/action-describe-instance-refreshes-request.js";
import {
  actionDescribeLifecycleHookTypesRequestSchema,
  type ActionDescribeLifecycleHookTypesRequest,
} from "../models/action-describe-lifecycle-hook-types-request.js";
import {
  actionDescribeMetricCollectionTypesRequestSchema,
  type ActionDescribeMetricCollectionTypesRequest,
} from "../models/action-describe-metric-collection-types-request.js";
import {
  actionDescribeScalingActivitiesRequestSchema,
  type ActionDescribeScalingActivitiesRequest,
} from "../models/action-describe-scaling-activities-request.js";
import {
  actionDescribeScalingProcessTypesRequestSchema,
  type ActionDescribeScalingProcessTypesRequest,
} from "../models/action-describe-scaling-process-types-request.js";
import {
  actionDescribeTagsRequestSchema,
  type ActionDescribeTagsRequest,
} from "../models/action-describe-tags-request.js";
import {
  actionDescribeTerminationPolicyTypesRequestSchema,
  type ActionDescribeTerminationPolicyTypesRequest,
} from "../models/action-describe-termination-policy-types-request.js";
import {
  actionDetachInstancesRequestSchema,
  type ActionDetachInstancesRequest,
} from "../models/action-detach-instances-request.js";
import {
  actionDisableMetricsCollectionRequestSchema,
  type ActionDisableMetricsCollectionRequest,
} from "../models/action-disable-metrics-collection-request.js";
import {
  actionEnableMetricsCollectionRequestSchema,
  type ActionEnableMetricsCollectionRequest,
} from "../models/action-enable-metrics-collection-request.js";
import {
  actionEnterStandbyRequestSchema,
  type ActionEnterStandbyRequest,
} from "../models/action-enter-standby-request.js";
import {
  actionExitStandbyRequestSchema,
  type ActionExitStandbyRequest,
} from "../models/action-exit-standby-request.js";
import {
  actionGetPredictiveScalingForecastRequestSchema,
  type ActionGetPredictiveScalingForecastRequest,
} from "../models/action-get-predictive-scaling-forecast-request.js";
import {
  actionLaunchInstancesRequestSchema,
  type ActionLaunchInstancesRequest,
} from "../models/action-launch-instances-request.js";
import {
  actionPutAccountSettingRequestSchema,
  type ActionPutAccountSettingRequest,
} from "../models/action-put-account-setting-request.js";
import {
  actionPutScalingPolicyRequestSchema,
  type ActionPutScalingPolicyRequest,
} from "../models/action-put-scaling-policy-request.js";
import {
  actionPutScheduledUpdateGroupActionRequestSchema,
  type ActionPutScheduledUpdateGroupActionRequest,
} from "../models/action-put-scheduled-update-group-action-request.js";
import {
  actionRecordLifecycleActionHeartbeatRequestSchema,
  type ActionRecordLifecycleActionHeartbeatRequest,
} from "../models/action-record-lifecycle-action-heartbeat-request.js";
import {
  actionResumeProcessesRequestSchema,
  type ActionResumeProcessesRequest,
} from "../models/action-resume-processes-request.js";
import {
  actionRollbackInstanceRefreshRequestSchema,
  type ActionRollbackInstanceRefreshRequest,
} from "../models/action-rollback-instance-refresh-request.js";
import {
  actionSetDesiredCapacityRequestSchema,
  type ActionSetDesiredCapacityRequest,
} from "../models/action-set-desired-capacity-request.js";
import {
  actionSetInstanceHealthRequestSchema,
  type ActionSetInstanceHealthRequest,
} from "../models/action-set-instance-health-request.js";
import {
  actionSetInstanceProtectionRequestSchema,
  type ActionSetInstanceProtectionRequest,
} from "../models/action-set-instance-protection-request.js";
import {
  actionStartInstanceRefreshRequestSchema,
  type ActionStartInstanceRefreshRequest,
} from "../models/action-start-instance-refresh-request.js";
import {
  actionSuspendProcessesRequestSchema,
  type ActionSuspendProcessesRequest,
} from "../models/action-suspend-processes-request.js";
import {
  actionTerminateInstanceInAutoScalingGroupRequestSchema,
  type ActionTerminateInstanceInAutoScalingGroupRequest,
} from "../models/action-terminate-instance-in-auto-scaling-group-request.js";
import {
  xAmzTargetGetScalingPlanResourceForecastDataSchema,
  type XAmzTargetGetScalingPlanResourceForecastData,
} from "../models/xamz-target-get-scaling-plan-resource-forecast-data.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Instances
   *
   * @remarks
   * Attaches one or more EC2 instances to the specified Auto Scaling group. When you attach
   * instances, Amazon EC2 Auto Scaling increases the desired capacity of the group by the number of
   * instances being attached. If the number of instances being attached plus the desired capacity
   * of the group exceeds the maximum size of the group, the operation fails. If there is a Classic
   * Load Balancer attached to your Auto Scaling group, the instances are also registered with the
   * load balancer. If there are target groups attached to your Auto Scaling group, the instances
   * are also registered with the target groups. For more information, see Detach or attach
   * instances in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.AttachInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachInstances(
    request: Operations.AttachInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AttachInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAttachInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AttachInstancesError,
      },
      options,
    );
  }

  /**
   * Batch Put Scheduled Update Group Action
   *
   * @remarks
   * Creates or updates one or more scheduled scaling actions for an Auto Scaling group.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchPutScheduledUpdateGroupActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchPutScheduledUpdateGroupAction(
    request: Operations.BatchPutScheduledUpdateGroupActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchPutScheduledUpdateGroupActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=BatchPutScheduledUpdateGroupAction"),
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
              schema: actionBatchPutScheduledUpdateGroupActionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchPutScheduledUpdateGroupActionError,
      },
      options,
    );
  }

  /**
   * Cancel Instance Refresh
   *
   * @remarks
   * Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback
   * is not in progress, an ActiveInstanceRefreshNotFound error occurs. This operation is part of
   * the instance refresh feature in Amazon EC2 Auto Scaling, which helps you update instances in
   * your Auto Scaling group after you make configuration changes. When you cancel an instance
   * refresh, this does not roll back any changes that it made. Use the RollbackInstanceRefresh API
   * to roll back instead.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelInstanceRefreshError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelInstanceRefresh(
    request: Operations.CancelInstanceRefreshRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CancelInstanceRefreshError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelInstanceRefresh"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelInstanceRefreshRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CancelInstanceRefreshError,
      },
      options,
    );
  }

  /**
   * Complete Lifecycle Action
   *
   * @remarks
   * Completes the lifecycle action for the specified token or instance with the specified result.
   * This step is a part of the procedure for adding a lifecycle hook to an Auto Scaling group:
   * (Optional) Create a launch template or launch configuration with a user data script that runs
   * while an instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda
   * function and a rule that allows Amazon EventBridge to invoke your Lambda function when an
   * instance is put into a wait state due to a lifecycle hook. (Optional) Create a notification
   * target and an IAM role. The target can be either an Amazon SQS queue or an Amazon SNS topic.
   * The role allows Amazon EC2 Auto Scaling to publish lifecycle notifications to the target.
   * Create the lifecycle hook. Specify whether the hook is used when the instances launch or
   * terminate. If you need more time, record the lifecycle action heartbeat to keep the instance in
   * a wait state. If you finish before the timeout period ends, send a callback by using the
   * CompleteLifecycleAction API call. For more information, see Complete a lifecycle action in the
   * Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CompleteLifecycleActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  completeLifecycleAction(
    request: Operations.CompleteLifecycleActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CompleteLifecycleActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CompleteLifecycleAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCompleteLifecycleActionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CompleteLifecycleActionError,
      },
      options,
    );
  }

  /**
   * Create Or Update Tags
   *
   * @remarks
   * Creates or updates tags for the specified Auto Scaling group. When you specify a tag with a key
   * that already exists, the operation overwrites the previous tag definition, and you do not get
   * an error message. For more information, see Tag Auto Scaling groups and instances in the Amazon
   * EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateOrUpdateTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createOrUpdateTags(
    request: Operations.CreateOrUpdateTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateOrUpdateTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateOrUpdateTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateOrUpdateTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateOrUpdateTagsError,
      },
      options,
    );
  }

  /**
   * Delete Tags
   *
   * @remarks
   * Deletes the specified tags.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTags(
    request: Operations.DeleteTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteTagsError,
      },
      options,
    );
  }

  /**
   * Describe Account Limits
   *
   * @remarks
   * Describes the current Amazon EC2 Auto Scaling resource quotas for your account. When you
   * establish an Amazon Web Services account, the account has initial quotas on the maximum number
   * of Auto Scaling groups and launch configurations that you can create in a given Region. For
   * more information, see Quotas for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAccountLimitsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountLimits(
    request: Operations.DescribeAccountLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeAccountLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAccountLimitsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeAccountLimitsError,
      },
      options,
    );
  }

  /**
   * Describe Account Settings
   *
   * @remarks
   * Describes the current Amazon EC2 Auto Scaling account settings for your account. Account
   * settings are a framework that allows you to enable or disable features for your account. The
   * framework also gives you visibility into features that will be enforced by a given date,
   * providing a time window to prepare for backwards-incompatible changes.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAccountSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountSettings(
    request: Operations.DescribeAccountSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeAccountSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAccountSettingsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeAccountSettingsError,
      },
      options,
    );
  }

  /**
   * Describe Adjustment Types
   *
   * @remarks
   * Describes the available adjustment types for step scaling and simple scaling policies. The
   * following adjustment types are supported: ChangeInCapacity ExactCapacity
   * PercentChangeInCapacity
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAdjustmentTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAdjustmentTypes(
    request: Operations.DescribeAdjustmentTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeAdjustmentTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAdjustmentTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAdjustmentTypesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeAdjustmentTypesError,
      },
      options,
    );
  }

  /**
   * Describe Auto Scaling Instances
   *
   * @remarks
   * Gets information about the Auto Scaling instances in the account and Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAutoScalingInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAutoScalingInstances(
    request: Operations.DescribeAutoScalingInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeAutoScalingInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAutoScalingInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeAutoScalingInstancesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeAutoScalingInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Auto Scaling Notification Types
   *
   * @remarks
   * Describes the notification types that are supported by Amazon EC2 Auto Scaling.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAutoScalingNotificationTypesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAutoScalingNotificationTypes(
    request: Operations.DescribeAutoScalingNotificationTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeAutoScalingNotificationTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAutoScalingNotificationTypes"),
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
              schema: actionDescribeAutoScalingNotificationTypesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeAutoScalingNotificationTypesError,
      },
      options,
    );
  }

  /**
   * Describe Instance Refreshes
   *
   * @remarks
   * Gets information about the instance refreshes for the specified Auto Scaling group from the
   * previous six weeks. This operation is part of the instance refresh feature in Amazon EC2 Auto
   * Scaling, which helps you update instances in your Auto Scaling group after you make
   * configuration changes. To help you determine the status of an instance refresh, Amazon EC2 Auto
   * Scaling returns information about the instance refreshes you previously initiated, including
   * their status, start time, end time, the percentage of the instance refresh that is complete,
   * and the number of instances remaining to update before the instance refresh is complete. If a
   * rollback is initiated while an instance refresh is in progress, Amazon EC2 Auto Scaling also
   * returns information about the rollback of the instance refresh.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeInstanceRefreshesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInstanceRefreshes(
    request: Operations.DescribeInstanceRefreshesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeInstanceRefreshesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceRefreshes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeInstanceRefreshesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeInstanceRefreshesError,
      },
      options,
    );
  }

  /**
   * Describe Lifecycle Hook Types
   *
   * @remarks
   * Describes the available types of lifecycle hooks. The following hook types are supported:
   * autoscaling:EC2_INSTANCE_LAUNCHING autoscaling:EC2_INSTANCE_TERMINATING
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeLifecycleHookTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLifecycleHookTypes(
    request: Operations.DescribeLifecycleHookTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeLifecycleHookTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLifecycleHookTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeLifecycleHookTypesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeLifecycleHookTypesError,
      },
      options,
    );
  }

  /**
   * Describe Metric Collection Types
   *
   * @remarks
   * Describes the available CloudWatch metrics for Amazon EC2 Auto Scaling.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetricCollectionTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMetricCollectionTypes(
    request: Operations.DescribeMetricCollectionTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetricCollectionTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeMetricCollectionTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeMetricCollectionTypesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetricCollectionTypesError,
      },
      options,
    );
  }

  /**
   * Describe Scaling Activities
   *
   * @remarks
   * Gets information about the scaling activities in the account and Region. When scaling events
   * occur, you see a record of the scaling activity in the scaling activities. For more
   * information, see Verify a scaling activity for an Auto Scaling group in the Amazon EC2 Auto
   * Scaling User Guide. If the scaling event succeeds, the value of the StatusCode element in the
   * response is Successful. If an attempt to launch instances failed, the StatusCode value is
   * Failed or Cancelled and the StatusMessage element in the response indicates the cause of the
   * failure. For help interpreting the StatusMessage, see Troubleshooting Amazon EC2 Auto Scaling
   * in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeScalingActivitiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScalingActivities(
    request: Operations.DescribeScalingActivitiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeScalingActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeScalingActivities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeScalingActivitiesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeScalingActivitiesError,
      },
      options,
    );
  }

  /**
   * Describe Scaling Plan Resources
   *
   * @remarks
   * Describes the scalable resources in the specified scaling plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeScalingPlanResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScalingPlanResources(
    request: Operations.DescribeScalingPlanResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeScalingPlanResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeScalingPlanResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeScalingPlanResourcesError,
      },
      options,
    );
  }

  /**
   * Describe Scaling Process Types
   *
   * @remarks
   * Describes the scaling process types for use with the ResumeProcesses and SuspendProcesses APIs.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeScalingProcessTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeScalingProcessTypes(
    request: Operations.DescribeScalingProcessTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeScalingProcessTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeScalingProcessTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeScalingProcessTypesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeScalingProcessTypesError,
      },
      options,
    );
  }

  /**
   * Describe Tags
   *
   * @remarks
   * Describes the specified tags. You can use filters to limit the results. For example, you can
   * query for the tags for a specific Auto Scaling group. You can specify multiple values for a
   * filter. A tag must match at least one of the specified values for it to be included in the
   * results. You can also specify multiple filters. The result includes information for a
   * particular tag only if it matches all the filters. If there's no match, no special message is
   * returned. For more information, see Tag Auto Scaling groups and instances in the Amazon EC2
   * Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTags(
    request: Operations.DescribeTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTagsError,
      },
      options,
    );
  }

  /**
   * Describe Termination Policy Types
   *
   * @remarks
   * Describes the termination policies supported by Amazon EC2 Auto Scaling. For more information,
   * see Configure termination policies for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTerminationPolicyTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTerminationPolicyTypes(
    request: Operations.DescribeTerminationPolicyTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTerminationPolicyTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTerminationPolicyTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTerminationPolicyTypesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTerminationPolicyTypesError,
      },
      options,
    );
  }

  /**
   * Detach Instances
   *
   * @remarks
   * Removes one or more instances from the specified Auto Scaling group. After the instances are
   * detached, you can manage them independent of the Auto Scaling group. If you do not specify the
   * option to decrement the desired capacity, Amazon EC2 Auto Scaling launches instances to replace
   * the ones that are detached. If there is a Classic Load Balancer attached to the Auto Scaling
   * group, the instances are deregistered from the load balancer. If there are target groups
   * attached to the Auto Scaling group, the instances are deregistered from the target groups. For
   * more information, see Detach or attach instances in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DetachInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachInstances(
    request: Operations.DetachInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DetachInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetachInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DetachInstancesError,
      },
      options,
    );
  }

  /**
   * Disable Metrics Collection
   *
   * @remarks
   * Disables group metrics collection for the specified Auto Scaling group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableMetricsCollectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableMetricsCollection(
    request: Operations.DisableMetricsCollectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableMetricsCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableMetricsCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDisableMetricsCollectionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableMetricsCollectionError,
      },
      options,
    );
  }

  /**
   * Enable Metrics Collection
   *
   * @remarks
   * Enables group metrics collection for the specified Auto Scaling group. You can use these
   * metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You
   * can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For
   * more information, see Monitor CloudWatch metrics for your Auto Scaling groups and instances in
   * the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableMetricsCollectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableMetricsCollection(
    request: Operations.EnableMetricsCollectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableMetricsCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableMetricsCollection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnableMetricsCollectionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableMetricsCollectionError,
      },
      options,
    );
  }

  /**
   * Enter Standby
   *
   * @remarks
   * Moves the specified instances into the standby state. If you choose to decrement the desired
   * capacity of the Auto Scaling group, the instances can enter standby as long as the desired
   * capacity of the Auto Scaling group after the instances are placed into standby is equal to or
   * greater than the minimum capacity of the group. If you choose not to decrement the desired
   * capacity of the Auto Scaling group, the Auto Scaling group launches new instances to replace
   * the instances on standby. For more information, see Temporarily removing instances from your
   * Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnterStandbyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enterStandby(
    request: Operations.EnterStandbyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnterStandbyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnterStandby"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEnterStandbyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnterStandbyError,
      },
      options,
    );
  }

  /**
   * Exit Standby
   *
   * @remarks
   * Moves the specified instances out of the standby state. After you put the instances back in
   * service, the desired capacity is incremented. For more information, see Temporarily removing
   * instances from your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExitStandbyError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exitStandby(
    request: Operations.ExitStandbyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ExitStandbyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExitStandby"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionExitStandbyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ExitStandbyError,
      },
      options,
    );
  }

  /**
   * Get Predictive Scaling Forecast
   *
   * @remarks
   * Retrieves the forecast data for a predictive scaling policy. Load forecasts are predictions of
   * the hourly load values using historical load data from CloudWatch and an analysis of historical
   * trends. Capacity forecasts are represented as predicted values for the minimum capacity that is
   * needed on an hourly basis, based on the hourly load forecast. A minimum of 24 hours of data is
   * required to create the initial forecasts. However, having a full 14 days of historical data
   * results in more accurate forecasts. For more information, see Predictive scaling for Amazon EC2
   * Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPredictiveScalingForecastError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPredictiveScalingForecast(
    request: Operations.GetPredictiveScalingForecastRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPredictiveScalingForecastError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetPredictiveScalingForecast"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetPredictiveScalingForecastRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPredictiveScalingForecastError,
      },
      options,
    );
  }

  /**
   * Get Scaling Plan Resource Forecast Data
   *
   * @remarks
   * Retrieves the forecast data for a scalable resource. Capacity forecasts are represented as
   * predicted values, or data points, that are calculated using historical data points from a
   * specified CloudWatch load metric. Data points are available for up to 56 days.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetScalingPlanResourceForecastDataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getScalingPlanResourceForecastData(
    request: Operations.GetScalingPlanResourceForecastDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetScalingPlanResourceForecastDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetScalingPlanResourceForecastData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetScalingPlanResourceForecastDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetScalingPlanResourceForecastDataError,
      },
      options,
    );
  }

  /**
   * Launch Instances
   *
   * @remarks
   * Launches a specified number of instances in an Auto Scaling group. Returns instance IDs and
   * other details if launch is successful or error details if launch is unsuccessful.
   *
   * @returns Success
   *
   * @throws {@link Operations.LaunchInstancesApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  launchInstances(
    request: Operations.LaunchInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.LaunchInstancesApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=LaunchInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionLaunchInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.LaunchInstancesApiError,
      },
      options,
    );
  }

  /**
   * Put Account Setting
   *
   * @remarks
   * Modifies an account setting for your account. You can use this operation to opt in or opt out
   * of features provided through account settings when permitted. Account settings give you control
   * over features that might have backwards-incompatible changes. When Amazon EC2 Auto Scaling
   * introduces such changes, account settings allow you to test and adopt new features. Some
   * account settings are enforced after a specified date. This means that after the enforcement
   * date, you can no longer modify the setting.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAccountSetting(
    request: Operations.PutAccountSettingRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutAccountSetting"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutAccountSettingRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Scaling Policy
   *
   * @remarks
   * Creates or updates a scaling policy for an Auto Scaling group. Scaling policies are used to
   * scale an Auto Scaling group based on configurable metrics. If no policies are defined, the
   * dynamic scaling and predictive scaling features are not used. For more information about using
   * dynamic scaling, see Target tracking scaling policies and Step and simple scaling policies in
   * the Amazon EC2 Auto Scaling User Guide. For more information about using predictive scaling,
   * see Predictive scaling for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   * You can view the scaling policies for an Auto Scaling group using the DescribePolicies API
   * call. If you are no longer using a scaling policy, you can delete it by calling the
   * DeletePolicy API.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutScalingPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putScalingPolicy(
    request: Operations.PutScalingPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutScalingPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutScalingPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPutScalingPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutScalingPolicyError,
      },
      options,
    );
  }

  /**
   * Put Scheduled Update Group Action
   *
   * @remarks
   * Creates or updates a scheduled scaling action for an Auto Scaling group. For more information,
   * see Scheduled scaling in the Amazon EC2 Auto Scaling User Guide. You can view the scheduled
   * actions for an Auto Scaling group using the DescribeScheduledActions API call. If you are no
   * longer using a scheduled action, you can delete it by calling the DeleteScheduledAction API. If
   * you try to schedule your action in the past, Amazon EC2 Auto Scaling returns an error message.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutScheduledUpdateGroupActionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putScheduledUpdateGroupAction(
    request: Operations.PutScheduledUpdateGroupActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutScheduledUpdateGroupActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PutScheduledUpdateGroupAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPutScheduledUpdateGroupActionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutScheduledUpdateGroupActionError,
      },
      options,
    );
  }

  /**
   * Record Lifecycle Action Heartbeat
   *
   * @remarks
   * Records a heartbeat for the lifecycle action associated with the specified token or instance.
   * This extends the timeout by the length of time defined using the PutLifecycleHook API call.
   * This step is a part of the procedure for adding a lifecycle hook to an Auto Scaling group:
   * (Optional) Create a launch template or launch configuration with a user data script that runs
   * while an instance is in a wait state due to a lifecycle hook. (Optional) Create a Lambda
   * function and a rule that allows Amazon EventBridge to invoke your Lambda function when an
   * instance is put into a wait state due to a lifecycle hook. (Optional) Create a notification
   * target and an IAM role. The target can be either an Amazon SQS queue or an Amazon SNS topic.
   * The role allows Amazon EC2 Auto Scaling to publish lifecycle notifications to the target.
   * Create the lifecycle hook. Specify whether the hook is used when the instances launch or
   * terminate. If you need more time, record the lifecycle action heartbeat to keep the instance in
   * a wait state. If you finish before the timeout period ends, send a callback by using the
   * CompleteLifecycleAction API call. For more information, see Amazon EC2 Auto Scaling lifecycle
   * hooks i
   *
   * @returns Success
   *
   * @throws {@link Operations.RecordLifecycleActionHeartbeatError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  recordLifecycleActionHeartbeat(
    request: Operations.RecordLifecycleActionHeartbeatRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RecordLifecycleActionHeartbeatError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RecordLifecycleActionHeartbeat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRecordLifecycleActionHeartbeatRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RecordLifecycleActionHeartbeatError,
      },
      options,
    );
  }

  /**
   * Resume Processes
   *
   * @remarks
   * Resumes the specified suspended auto scaling processes, or all suspended process, for the
   * specified Auto Scaling group. For more information, see Suspend and resume Amazon EC2 Auto
   * Scaling processes in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResumeProcessesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resumeProcesses(
    request: Operations.ResumeProcessesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ResumeProcessesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResumeProcesses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResumeProcessesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ResumeProcessesError,
      },
      options,
    );
  }

  /**
   * Rollback Instance Refresh
   *
   * @remarks
   * Cancels an instance refresh that is in progress and rolls back any changes that it made. Amazon
   * EC2 Auto Scaling replaces any instances that were replaced during the instance refresh. This
   * restores your Auto Scaling group to the configuration that it was using before the start of the
   * instance refresh. This operation is part of the instance refresh feature in Amazon EC2 Auto
   * Scaling, which helps you update instances in your Auto Scaling group after you make
   * configuration changes. A rollback is not supported in the following situations: There is no
   * desired configuration specified for the instance refresh. The Auto Scaling group has a launch
   * template that uses an Amazon Web Services Systems Manager parameter instead of an AMI ID for
   * the ImageId property. The Auto Scaling group uses the launch template's $Latest or $Default
   * version. When you receive a successful response from this operation, Amazon EC2 Auto Scaling
   * immediately begins replacing instances. You can check the status of this operation through the
   * DescribeInstanceRefreshes API operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.RollbackInstanceRefreshError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rollbackInstanceRefresh(
    request: Operations.RollbackInstanceRefreshRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RollbackInstanceRefreshError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RollbackInstanceRefresh"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRollbackInstanceRefreshRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RollbackInstanceRefreshError,
      },
      options,
    );
  }

  /**
   * Set Desired Capacity
   *
   * @remarks
   * Sets the size of the specified Auto Scaling group. If a scale-in activity occurs as a result of
   * a new DesiredCapacity value that is lower than the current size of the group, the Auto Scaling
   * group uses its termination policy to determine which instances to terminate. For more
   * information, see Manual scaling in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetDesiredCapacityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setDesiredCapacity(
    request: Operations.SetDesiredCapacityRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetDesiredCapacityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetDesiredCapacity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetDesiredCapacityRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetDesiredCapacityError,
      },
      options,
    );
  }

  /**
   * Set Instance Health
   *
   * @remarks
   * Sets the health status of the specified instance. For more information, see Set up a custom
   * health check for your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetInstanceHealthError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setInstanceHealth(
    request: Operations.SetInstanceHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetInstanceHealthError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetInstanceHealth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetInstanceHealthRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetInstanceHealthError,
      },
      options,
    );
  }

  /**
   * Set Instance Protection
   *
   * @remarks
   * Updates the instance protection settings of the specified instances. This operation cannot be
   * called on instances in a warm pool. For more information, see Use instance scale-in protection
   * in the Amazon EC2 Auto Scaling User Guide. If you exceed your maximum limit of instance IDs,
   * which is 50 per Auto Scaling group, the call fails.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetInstanceProtectionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setInstanceProtection(
    request: Operations.SetInstanceProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetInstanceProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetInstanceProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetInstanceProtectionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetInstanceProtectionError,
      },
      options,
    );
  }

  /**
   * Start Instance Refresh
   *
   * @remarks
   * Starts an instance refresh. This operation is part of the instance refresh feature in Amazon
   * EC2 Auto Scaling, which helps you update instances in your Auto Scaling group. This feature is
   * helpful, for example, when you have a new AMI or a new user data script. You just need to
   * create a new launch template that specifies the new AMI or user data script. Then start an
   * instance refresh to immediately begin the process of updating instances in the group. If
   * successful, the request's response contains a unique ID that you can use to track the progress
   * of the instance refresh. To query its status, call the DescribeInstanceRefreshes API. To
   * describe the instance refreshes that have already run, call the DescribeInstanceRefreshes API.
   * To cancel an instance refresh that is in progress, use the CancelInstanceRefresh API. An
   * instance refresh might fail for several reasons, such as EC2 launch failures, misconfigured
   * health checks, or not ignoring or allowing the termination of instances that are in Standby
   * state or protected from scale in. You can monitor for failed EC2 launches using the scaling
   * activities. To find the scaling activities, call the DescribeScalingActivities API. If you
   * enable
   *
   * @returns Success
   *
   * @throws {@link Operations.StartInstanceRefreshError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startInstanceRefresh(
    request: Operations.StartInstanceRefreshRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartInstanceRefreshError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartInstanceRefresh"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStartInstanceRefreshRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartInstanceRefreshError,
      },
      options,
    );
  }

  /**
   * Suspend Processes
   *
   * @remarks
   * Suspends the specified auto scaling processes, or all processes, for the specified Auto Scaling
   * group. If you suspend either the Launch or Terminate process types, it can prevent other
   * process types from functioning properly. For more information, see Suspend and resume Amazon
   * EC2 Auto Scaling processes in the Amazon EC2 Auto Scaling User Guide. To resume processes that
   * have been suspended, call the ResumeProcesses API.
   *
   * @returns Success
   *
   * @throws {@link Operations.SuspendProcessesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  suspendProcesses(
    request: Operations.SuspendProcessesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SuspendProcessesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SuspendProcesses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSuspendProcessesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SuspendProcessesError,
      },
      options,
    );
  }

  /**
   * Terminate Instance In Auto Scaling Group
   *
   * @remarks
   * Terminates the specified instance and optionally adjusts the desired group size. This operation
   * cannot be called on instances in a warm pool. This call simply makes a termination request. The
   * instances are not terminated immediately. When an instance is terminated, the instance status
   * changes to terminated. You can't connect to or start an instance after you've terminated it. If
   * you do not specify the option to decrement the desired capacity, Amazon EC2 Auto Scaling
   * launches instances to replace the ones that are terminated. To terminate multiple instances in
   * a single call, use the InstanceIds and AutoScalingGroupName parameters instead of InstanceId.
   * When terminating multiple instances, the response populates Activities instead of Activity. By
   * default, Amazon EC2 Auto Scaling balances instances across all Availability Zones. If you
   * decrement the desired capacity, your Auto Scaling group can become unbalanced between
   * Availability Zones. Amazon EC2 Auto Scaling tries to rebalance the group, and rebalancing might
   * terminate instances in other zones. For more information, see Manual scaling in the Amazon EC2
   * Auto Scaling User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.TerminateInstanceInAutoScalingGroupError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEc2AutoScalingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  terminateInstanceInAutoScalingGroup(
    request: Operations.TerminateInstanceInAutoScalingGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TerminateInstanceInAutoScalingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TerminateInstanceInAutoScalingGroup"),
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
              schema: actionTerminateInstanceInAutoScalingGroupRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TerminateInstanceInAutoScalingGroupError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AttachInstancesRequest = {
    body2: ActionAttachInstancesRequest;
  };

  export class AttachInstancesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachInstancesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchPutScheduledUpdateGroupActionRequest = {
    body2: ActionBatchPutScheduledUpdateGroupActionRequest;
  };

  export class BatchPutScheduledUpdateGroupActionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutScheduledUpdateGroupActionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CancelInstanceRefreshRequest = {
    body2: ActionCancelInstanceRefreshRequest;
  };

  export class CancelInstanceRefreshError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelInstanceRefreshError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompleteLifecycleActionRequest = {
    body2: ActionCompleteLifecycleActionRequest;
  };

  export class CompleteLifecycleActionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CompleteLifecycleActionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateOrUpdateTagsRequest = {
    body2: ActionCreateOrUpdateTagsRequest;
  };

  export class CreateOrUpdateTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateOrUpdateTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTagsRequest = {
    body2: ActionDeleteTagsRequest;
  };

  export class DeleteTagsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTagsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountLimitsRequest = {
    body2: ActionDescribeAccountLimitsRequest;
  };

  export class DescribeAccountLimitsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountLimitsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountSettingsRequest = {
    body2: ActionDescribeAccountSettingsRequest;
  };

  export class DescribeAccountSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAdjustmentTypesRequest = {
    body2: ActionDescribeAdjustmentTypesRequest;
  };

  export class DescribeAdjustmentTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAdjustmentTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAutoScalingInstancesRequest = {
    body2: ActionDescribeAutoScalingInstancesRequest;
  };

  export class DescribeAutoScalingInstancesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAutoScalingInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAutoScalingNotificationTypesRequest = {
    body2: ActionDescribeAutoScalingNotificationTypesRequest;
  };

  export class DescribeAutoScalingNotificationTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAutoScalingNotificationTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstanceRefreshesRequest = {
    body2: ActionDescribeInstanceRefreshesRequest;
  };

  export class DescribeInstanceRefreshesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceRefreshesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLifecycleHookTypesRequest = {
    body2: ActionDescribeLifecycleHookTypesRequest;
  };

  export class DescribeLifecycleHookTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLifecycleHookTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetricCollectionTypesRequest = {
    body2: ActionDescribeMetricCollectionTypesRequest;
  };

  export class DescribeMetricCollectionTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetricCollectionTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScalingActivitiesRequest = {
    body2: ActionDescribeScalingActivitiesRequest;
  };

  export class DescribeScalingActivitiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScalingActivitiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScalingPlanResourcesRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DescribeScalingPlanResourcesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScalingPlanResourcesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeScalingProcessTypesRequest = {
    body2: ActionDescribeScalingProcessTypesRequest;
  };

  export class DescribeScalingProcessTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeScalingProcessTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTagsRequest = {
    body2: ActionDescribeTagsRequest;
  };

  export class DescribeTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTerminationPolicyTypesRequest = {
    body2: ActionDescribeTerminationPolicyTypesRequest;
  };

  export class DescribeTerminationPolicyTypesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTerminationPolicyTypesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DetachInstancesRequest = {
    body2: ActionDetachInstancesRequest;
  };

  export class DetachInstancesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachInstancesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableMetricsCollectionRequest = {
    body2: ActionDisableMetricsCollectionRequest;
  };

  export class DisableMetricsCollectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableMetricsCollectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableMetricsCollectionRequest = {
    body2: ActionEnableMetricsCollectionRequest;
  };

  export class EnableMetricsCollectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableMetricsCollectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnterStandbyRequest = {
    body2: ActionEnterStandbyRequest;
  };

  export class EnterStandbyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnterStandbyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ExitStandbyRequest = {
    body2: ActionExitStandbyRequest;
  };

  export class ExitStandbyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExitStandbyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetPredictiveScalingForecastRequest = {
    body2: ActionGetPredictiveScalingForecastRequest;
  };

  export class GetPredictiveScalingForecastError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPredictiveScalingForecastError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetScalingPlanResourceForecastDataRequestParams = {
    xAmzTarget: XAmzTargetGetScalingPlanResourceForecastData;
  };

  export class GetScalingPlanResourceForecastDataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetScalingPlanResourceForecastDataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type LaunchInstancesRequestParams = {
    body2: ActionLaunchInstancesRequest;
  };

  export class LaunchInstancesApiError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<LaunchInstancesApiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountSettingRequest = {
    body2: ActionPutAccountSettingRequest;
  };

  export type PutScalingPolicyRequest = {
    body2: ActionPutScalingPolicyRequest;
  };

  export class PutScalingPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutScalingPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutScheduledUpdateGroupActionRequest = {
    body2: ActionPutScheduledUpdateGroupActionRequest;
  };

  export class PutScheduledUpdateGroupActionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutScheduledUpdateGroupActionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RecordLifecycleActionHeartbeatRequest = {
    body2: ActionRecordLifecycleActionHeartbeatRequest;
  };

  export class RecordLifecycleActionHeartbeatError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RecordLifecycleActionHeartbeatError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResumeProcessesRequest = {
    body2: ActionResumeProcessesRequest;
  };

  export class ResumeProcessesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResumeProcessesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RollbackInstanceRefreshRequest = {
    body2: ActionRollbackInstanceRefreshRequest;
  };

  export class RollbackInstanceRefreshError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RollbackInstanceRefreshError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetDesiredCapacityRequest = {
    body2: ActionSetDesiredCapacityRequest;
  };

  export class SetDesiredCapacityError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetDesiredCapacityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetInstanceHealthRequest = {
    body2: ActionSetInstanceHealthRequest;
  };

  export class SetInstanceHealthError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetInstanceHealthError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetInstanceProtectionRequest = {
    body2: ActionSetInstanceProtectionRequest;
  };

  export class SetInstanceProtectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetInstanceProtectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartInstanceRefreshRequest = {
    body2: ActionStartInstanceRefreshRequest;
  };

  export class StartInstanceRefreshError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartInstanceRefreshError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SuspendProcessesRequest = {
    body2: ActionSuspendProcessesRequest;
  };

  export class SuspendProcessesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SuspendProcessesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TerminateInstanceInAutoScalingGroupRequest = {
    body2: ActionTerminateInstanceInAutoScalingGroupRequest;
  };

  export class TerminateInstanceInAutoScalingGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TerminateInstanceInAutoScalingGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
