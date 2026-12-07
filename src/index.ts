export { AmazonEc2AutoScalingClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AutoScalingGroupApi } from "./resources/auto-scaling-group-api.js";
export { LaunchConfigurationApi } from "./resources/launch-configuration-api.js";
export { LifecycleHookApi } from "./resources/lifecycle-hook-api.js";
export { LoadBalancer } from "./resources/load-balancer.js";
export { LoadBalancerTargetGroup } from "./resources/load-balancer-target-group.js";
export { NotificationConfigurationApi } from "./resources/notification-configuration-api.js";
export { Operations } from "./resources/operations.js";
export { Policy } from "./resources/policy.js";
export { ScalingPlanApi } from "./resources/scaling-plan-api.js";
export { ScheduledAction } from "./resources/scheduled-action.js";
export { TrafficSource } from "./resources/traffic-source.js";
export { WarmPool } from "./resources/warm-pool.js";

export {
  acceleratorCountRequestSchema,
  type AcceleratorCountRequest,
} from "./models/accelerator-count-request.js";
export { AcceleratorManufacturer, acceleratorManufacturerSchema } from "./models/accelerator-manufacturer.js";
export { AcceleratorName, acceleratorNameSchema } from "./models/accelerator-name.js";
export {
  acceleratorTotalMemoryMiBRequestSchema,
  type AcceleratorTotalMemoryMiBRequest,
} from "./models/accelerator-total-memory-mi-brequest.js";
export { AcceleratorType, acceleratorTypeSchema } from "./models/accelerator-type.js";
export { accountSettingSchema, type AccountSetting } from "./models/account-setting.js";
export {
  actionAttachInstancesRequestSchema,
  type ActionAttachInstancesRequest,
} from "./models/action-attach-instances-request.js";
export {
  actionAttachLoadBalancerTargetGroupsRequestSchema,
  type ActionAttachLoadBalancerTargetGroupsRequest,
} from "./models/action-attach-load-balancer-target-groups-request.js";
export {
  actionAttachLoadBalancersRequestSchema,
  type ActionAttachLoadBalancersRequest,
} from "./models/action-attach-load-balancers-request.js";
export {
  actionAttachTrafficSourcesRequestSchema,
  type ActionAttachTrafficSourcesRequest,
} from "./models/action-attach-traffic-sources-request.js";
export {
  actionBatchDeleteScheduledActionRequestSchema,
  type ActionBatchDeleteScheduledActionRequest,
} from "./models/action-batch-delete-scheduled-action-request.js";
export {
  actionBatchPutScheduledUpdateGroupActionRequestSchema,
  type ActionBatchPutScheduledUpdateGroupActionRequest,
} from "./models/action-batch-put-scheduled-update-group-action-request.js";
export {
  actionCancelInstanceRefreshRequestSchema,
  type ActionCancelInstanceRefreshRequest,
} from "./models/action-cancel-instance-refresh-request.js";
export {
  actionCompleteLifecycleActionRequestSchema,
  type ActionCompleteLifecycleActionRequest,
} from "./models/action-complete-lifecycle-action-request.js";
export {
  actionCreateAutoScalingGroupRequestSchema,
  type ActionCreateAutoScalingGroupRequest,
} from "./models/action-create-auto-scaling-group-request.js";
export {
  actionCreateLaunchConfigurationRequestSchema,
  type ActionCreateLaunchConfigurationRequest,
} from "./models/action-create-launch-configuration-request.js";
export {
  actionCreateOrUpdateTagsRequestSchema,
  type ActionCreateOrUpdateTagsRequest,
} from "./models/action-create-or-update-tags-request.js";
export {
  actionDeleteAutoScalingGroupRequestSchema,
  type ActionDeleteAutoScalingGroupRequest,
} from "./models/action-delete-auto-scaling-group-request.js";
export {
  actionDeleteLaunchConfigurationRequestSchema,
  type ActionDeleteLaunchConfigurationRequest,
} from "./models/action-delete-launch-configuration-request.js";
export {
  actionDeleteLifecycleHookRequestSchema,
  type ActionDeleteLifecycleHookRequest,
} from "./models/action-delete-lifecycle-hook-request.js";
export {
  actionDeleteNotificationConfigurationRequestSchema,
  type ActionDeleteNotificationConfigurationRequest,
} from "./models/action-delete-notification-configuration-request.js";
export {
  actionDeletePolicyRequestSchema,
  type ActionDeletePolicyRequest,
} from "./models/action-delete-policy-request.js";
export {
  actionDeleteScheduledActionRequestSchema,
  type ActionDeleteScheduledActionRequest,
} from "./models/action-delete-scheduled-action-request.js";
export {
  actionDeleteTagsRequestSchema,
  type ActionDeleteTagsRequest,
} from "./models/action-delete-tags-request.js";
export {
  actionDeleteWarmPoolRequestSchema,
  type ActionDeleteWarmPoolRequest,
} from "./models/action-delete-warm-pool-request.js";
export {
  actionDescribeAccountLimitsRequestSchema,
  type ActionDescribeAccountLimitsRequest,
} from "./models/action-describe-account-limits-request.js";
export {
  actionDescribeAccountSettingsRequestSchema,
  type ActionDescribeAccountSettingsRequest,
} from "./models/action-describe-account-settings-request.js";
export {
  actionDescribeAdjustmentTypesRequestSchema,
  type ActionDescribeAdjustmentTypesRequest,
} from "./models/action-describe-adjustment-types-request.js";
export {
  actionDescribeAutoScalingGroupsRequestSchema,
  type ActionDescribeAutoScalingGroupsRequest,
} from "./models/action-describe-auto-scaling-groups-request.js";
export {
  actionDescribeAutoScalingInstancesRequestSchema,
  type ActionDescribeAutoScalingInstancesRequest,
} from "./models/action-describe-auto-scaling-instances-request.js";
export {
  actionDescribeAutoScalingNotificationTypesRequestSchema,
  type ActionDescribeAutoScalingNotificationTypesRequest,
} from "./models/action-describe-auto-scaling-notification-types-request.js";
export {
  actionDescribeInstanceRefreshesRequestSchema,
  type ActionDescribeInstanceRefreshesRequest,
} from "./models/action-describe-instance-refreshes-request.js";
export {
  actionDescribeLaunchConfigurationsRequestSchema,
  type ActionDescribeLaunchConfigurationsRequest,
} from "./models/action-describe-launch-configurations-request.js";
export {
  actionDescribeLifecycleHookTypesRequestSchema,
  type ActionDescribeLifecycleHookTypesRequest,
} from "./models/action-describe-lifecycle-hook-types-request.js";
export {
  actionDescribeLifecycleHooksRequestSchema,
  type ActionDescribeLifecycleHooksRequest,
} from "./models/action-describe-lifecycle-hooks-request.js";
export {
  actionDescribeLoadBalancerTargetGroupsRequestSchema,
  type ActionDescribeLoadBalancerTargetGroupsRequest,
} from "./models/action-describe-load-balancer-target-groups-request.js";
export {
  actionDescribeLoadBalancersRequestSchema,
  type ActionDescribeLoadBalancersRequest,
} from "./models/action-describe-load-balancers-request.js";
export {
  actionDescribeMetricCollectionTypesRequestSchema,
  type ActionDescribeMetricCollectionTypesRequest,
} from "./models/action-describe-metric-collection-types-request.js";
export {
  actionDescribeNotificationConfigurationsRequestSchema,
  type ActionDescribeNotificationConfigurationsRequest,
} from "./models/action-describe-notification-configurations-request.js";
export {
  actionDescribePoliciesRequestSchema,
  type ActionDescribePoliciesRequest,
} from "./models/action-describe-policies-request.js";
export {
  actionDescribeScalingActivitiesRequestSchema,
  type ActionDescribeScalingActivitiesRequest,
} from "./models/action-describe-scaling-activities-request.js";
export {
  actionDescribeScalingProcessTypesRequestSchema,
  type ActionDescribeScalingProcessTypesRequest,
} from "./models/action-describe-scaling-process-types-request.js";
export {
  actionDescribeScheduledActionsRequestSchema,
  type ActionDescribeScheduledActionsRequest,
} from "./models/action-describe-scheduled-actions-request.js";
export {
  actionDescribeTagsRequestSchema,
  type ActionDescribeTagsRequest,
} from "./models/action-describe-tags-request.js";
export {
  actionDescribeTerminationPolicyTypesRequestSchema,
  type ActionDescribeTerminationPolicyTypesRequest,
} from "./models/action-describe-termination-policy-types-request.js";
export {
  actionDescribeTrafficSourcesRequestSchema,
  type ActionDescribeTrafficSourcesRequest,
} from "./models/action-describe-traffic-sources-request.js";
export {
  actionDescribeWarmPoolRequestSchema,
  type ActionDescribeWarmPoolRequest,
} from "./models/action-describe-warm-pool-request.js";
export {
  actionDetachInstancesRequestSchema,
  type ActionDetachInstancesRequest,
} from "./models/action-detach-instances-request.js";
export {
  actionDetachLoadBalancerTargetGroupsRequestSchema,
  type ActionDetachLoadBalancerTargetGroupsRequest,
} from "./models/action-detach-load-balancer-target-groups-request.js";
export {
  actionDetachLoadBalancersRequestSchema,
  type ActionDetachLoadBalancersRequest,
} from "./models/action-detach-load-balancers-request.js";
export {
  actionDetachTrafficSourcesRequestSchema,
  type ActionDetachTrafficSourcesRequest,
} from "./models/action-detach-traffic-sources-request.js";
export {
  actionDisableMetricsCollectionRequestSchema,
  type ActionDisableMetricsCollectionRequest,
} from "./models/action-disable-metrics-collection-request.js";
export {
  actionEnableMetricsCollectionRequestSchema,
  type ActionEnableMetricsCollectionRequest,
} from "./models/action-enable-metrics-collection-request.js";
export {
  actionEnterStandbyRequestSchema,
  type ActionEnterStandbyRequest,
} from "./models/action-enter-standby-request.js";
export {
  actionExecutePolicyRequestSchema,
  type ActionExecutePolicyRequest,
} from "./models/action-execute-policy-request.js";
export {
  actionExitStandbyRequestSchema,
  type ActionExitStandbyRequest,
} from "./models/action-exit-standby-request.js";
export {
  actionGetPredictiveScalingForecastRequestSchema,
  type ActionGetPredictiveScalingForecastRequest,
} from "./models/action-get-predictive-scaling-forecast-request.js";
export {
  actionLaunchInstancesRequestSchema,
  type ActionLaunchInstancesRequest,
} from "./models/action-launch-instances-request.js";
export {
  actionPutAccountSettingRequestSchema,
  type ActionPutAccountSettingRequest,
} from "./models/action-put-account-setting-request.js";
export {
  actionPutLifecycleHookRequestSchema,
  type ActionPutLifecycleHookRequest,
} from "./models/action-put-lifecycle-hook-request.js";
export {
  actionPutNotificationConfigurationRequestSchema,
  type ActionPutNotificationConfigurationRequest,
} from "./models/action-put-notification-configuration-request.js";
export {
  actionPutScalingPolicyRequestSchema,
  type ActionPutScalingPolicyRequest,
} from "./models/action-put-scaling-policy-request.js";
export {
  actionPutScheduledUpdateGroupActionRequestSchema,
  type ActionPutScheduledUpdateGroupActionRequest,
} from "./models/action-put-scheduled-update-group-action-request.js";
export {
  actionPutWarmPoolRequestSchema,
  type ActionPutWarmPoolRequest,
} from "./models/action-put-warm-pool-request.js";
export {
  actionRecordLifecycleActionHeartbeatRequestSchema,
  type ActionRecordLifecycleActionHeartbeatRequest,
} from "./models/action-record-lifecycle-action-heartbeat-request.js";
export {
  actionResumeProcessesRequestSchema,
  type ActionResumeProcessesRequest,
} from "./models/action-resume-processes-request.js";
export {
  actionRollbackInstanceRefreshRequestSchema,
  type ActionRollbackInstanceRefreshRequest,
} from "./models/action-rollback-instance-refresh-request.js";
export {
  actionSetDesiredCapacityRequestSchema,
  type ActionSetDesiredCapacityRequest,
} from "./models/action-set-desired-capacity-request.js";
export {
  actionSetInstanceHealthRequestSchema,
  type ActionSetInstanceHealthRequest,
} from "./models/action-set-instance-health-request.js";
export {
  actionSetInstanceProtectionRequestSchema,
  type ActionSetInstanceProtectionRequest,
} from "./models/action-set-instance-protection-request.js";
export {
  actionStartInstanceRefreshRequestSchema,
  type ActionStartInstanceRefreshRequest,
} from "./models/action-start-instance-refresh-request.js";
export {
  actionSuspendProcessesRequestSchema,
  type ActionSuspendProcessesRequest,
} from "./models/action-suspend-processes-request.js";
export {
  actionTerminateInstanceInAutoScalingGroupRequestSchema,
  type ActionTerminateInstanceInAutoScalingGroupRequest,
} from "./models/action-terminate-instance-in-auto-scaling-group-request.js";
export {
  actionUpdateAutoScalingGroupRequestSchema,
  type ActionUpdateAutoScalingGroupRequest,
} from "./models/action-update-auto-scaling-group-request.js";
export {
  activeInstanceRefreshNotFoundFaultSchema,
  type ActiveInstanceRefreshNotFoundFault,
} from "./models/active-instance-refresh-not-found-fault.js";
export {
  activeInstanceRefreshNotFoundFaultErrorSchema,
  type ActiveInstanceRefreshNotFoundFaultError,
} from "./models/active-instance-refresh-not-found-fault-error.js";
export { activitiesTypeSchema, type ActivitiesType } from "./models/activities-type.js";
export { activitySchema, type Activity } from "./models/activity.js";
export { activityTypeSchema, type ActivityType } from "./models/activity-type.js";
export { adjustmentTypeSchema, type AdjustmentType } from "./models/adjustment-type.js";
export { alarmSchema, type Alarm } from "./models/alarm.js";
export { alarmSpecificationSchema, type AlarmSpecification } from "./models/alarm-specification.js";
export { alreadyExistsFaultSchema, type AlreadyExistsFault } from "./models/already-exists-fault.js";
export {
  alreadyExistsFaultErrorSchema,
  type AlreadyExistsFaultError,
} from "./models/already-exists-fault-error.js";
export { applicationSourceSchema, type ApplicationSource } from "./models/application-source.js";
export { attachInstancesQuerySchema, type AttachInstancesQuery } from "./models/attach-instances-query.js";
export {
  attachLoadBalancerTargetGroupsTypeSchema,
  type AttachLoadBalancerTargetGroupsType,
} from "./models/attach-load-balancer-target-groups-type.js";
export {
  attachLoadBalancersTypeSchema,
  type AttachLoadBalancersType,
} from "./models/attach-load-balancers-type.js";
export {
  attachTrafficSourcesTypeSchema,
  type AttachTrafficSourcesType,
} from "./models/attach-traffic-sources-type.js";
export { autoScalingGroupSchema, type AutoScalingGroup } from "./models/auto-scaling-group.js";
export {
  autoScalingGroupNamesTypeSchema,
  type AutoScalingGroupNamesType,
} from "./models/auto-scaling-group-names-type.js";
export {
  autoScalingGroupsTypeSchema,
  type AutoScalingGroupsType,
} from "./models/auto-scaling-groups-type.js";
export {
  autoScalingInstanceDetailsSchema,
  type AutoScalingInstanceDetails,
} from "./models/auto-scaling-instance-details.js";
export {
  autoScalingInstancesTypeSchema,
  type AutoScalingInstancesType,
} from "./models/auto-scaling-instances-type.js";
export {
  autoscalingPlansScalingPolicySchema,
  type AutoscalingPlansScalingPolicy,
} from "./models/autoscaling-plans-scaling-policy.js";
export {
  autoscalingPlansTargetTrackingConfigurationSchema,
  type AutoscalingPlansTargetTrackingConfiguration,
} from "./models/autoscaling-plans-target-tracking-configuration.js";
export {
  availabilityZoneDistributionSchema,
  type AvailabilityZoneDistribution,
} from "./models/availability-zone-distribution.js";
export {
  availabilityZoneImpairmentPolicySchema,
  type AvailabilityZoneImpairmentPolicy,
} from "./models/availability-zone-impairment-policy.js";
export { BareMetal, bareMetalSchema } from "./models/bare-metal.js";
export {
  baselineEbsBandwidthMbpsRequestSchema,
  type BaselineEbsBandwidthMbpsRequest,
} from "./models/baseline-ebs-bandwidth-mbps-request.js";
export {
  baselinePerformanceFactorsRequestSchema,
  type BaselinePerformanceFactorsRequest,
} from "./models/baseline-performance-factors-request.js";
export {
  batchDeleteScheduledActionAnswerSchema,
  type BatchDeleteScheduledActionAnswer,
} from "./models/batch-delete-scheduled-action-answer.js";
export {
  batchDeleteScheduledActionTypeSchema,
  type BatchDeleteScheduledActionType,
} from "./models/batch-delete-scheduled-action-type.js";
export {
  batchPutScheduledUpdateGroupActionAnswerSchema,
  type BatchPutScheduledUpdateGroupActionAnswer,
} from "./models/batch-put-scheduled-update-group-action-answer.js";
export {
  batchPutScheduledUpdateGroupActionTypeSchema,
  type BatchPutScheduledUpdateGroupActionType,
} from "./models/batch-put-scheduled-update-group-action-type.js";
export { blockDeviceMappingSchema, type BlockDeviceMapping } from "./models/block-device-mapping.js";
export { BurstablePerformance, burstablePerformanceSchema } from "./models/burstable-performance.js";
export {
  cancelInstanceRefreshAnswerSchema,
  type CancelInstanceRefreshAnswer,
} from "./models/cancel-instance-refresh-answer.js";
export {
  cancelInstanceRefreshTypeSchema,
  type CancelInstanceRefreshType,
} from "./models/cancel-instance-refresh-type.js";
export {
  CapacityDistributionStrategy,
  capacityDistributionStrategySchema,
} from "./models/capacity-distribution-strategy.js";
export { capacityForecastSchema, type CapacityForecast } from "./models/capacity-forecast.js";
export {
  CapacityReservationPreference,
  capacityReservationPreferenceSchema,
} from "./models/capacity-reservation-preference.js";
export {
  capacityReservationSpecificationSchema,
  type CapacityReservationSpecification,
} from "./models/capacity-reservation-specification.js";
export {
  capacityReservationTargetSchema,
  type CapacityReservationTarget,
} from "./models/capacity-reservation-target.js";
export {
  completeLifecycleActionTypeSchema,
  type CompleteLifecycleActionType,
} from "./models/complete-lifecycle-action-type.js";
export {
  concurrentUpdateExceptionSchema,
  type ConcurrentUpdateException,
} from "./models/concurrent-update-exception.js";
export {
  concurrentUpdateExceptionErrorSchema,
  type ConcurrentUpdateExceptionError,
} from "./models/concurrent-update-exception-error.js";
export { CpuManufacturer, cpuManufacturerSchema } from "./models/cpu-manufacturer.js";
export {
  cpuPerformanceFactorRequestSchema,
  type CpuPerformanceFactorRequest,
} from "./models/cpu-performance-factor-request.js";
export {
  createAutoScalingGroupTypeSchema,
  type CreateAutoScalingGroupType,
} from "./models/create-auto-scaling-group-type.js";
export {
  createLaunchConfigurationTypeSchema,
  type CreateLaunchConfigurationType,
} from "./models/create-launch-configuration-type.js";
export {
  createOrUpdateTagsTypeSchema,
  type CreateOrUpdateTagsType,
} from "./models/create-or-update-tags-type.js";
export {
  createScalingPlanRequestSchema,
  type CreateScalingPlanRequest,
} from "./models/create-scaling-plan-request.js";
export {
  createScalingPlanResponseSchema,
  type CreateScalingPlanResponse,
} from "./models/create-scaling-plan-response.js";
export {
  customizedLoadMetricSpecificationSchema,
  type CustomizedLoadMetricSpecification,
} from "./models/customized-load-metric-specification.js";
export {
  customizedMetricSpecificationSchema,
  type CustomizedMetricSpecification,
} from "./models/customized-metric-specification.js";
export {
  customizedScalingMetricSpecificationSchema,
  type CustomizedScalingMetricSpecification,
} from "./models/customized-scaling-metric-specification.js";
export { datapointSchema, type Datapoint } from "./models/datapoint.js";
export {
  deleteAutoScalingGroupTypeSchema,
  type DeleteAutoScalingGroupType,
} from "./models/delete-auto-scaling-group-type.js";
export {
  deleteLifecycleHookTypeSchema,
  type DeleteLifecycleHookType,
} from "./models/delete-lifecycle-hook-type.js";
export {
  deleteNotificationConfigurationTypeSchema,
  type DeleteNotificationConfigurationType,
} from "./models/delete-notification-configuration-type.js";
export { deletePolicyTypeSchema, type DeletePolicyType } from "./models/delete-policy-type.js";
export {
  deleteScalingPlanRequestSchema,
  type DeleteScalingPlanRequest,
} from "./models/delete-scaling-plan-request.js";
export {
  deleteScheduledActionTypeSchema,
  type DeleteScheduledActionType,
} from "./models/delete-scheduled-action-type.js";
export { deleteTagsTypeSchema, type DeleteTagsType } from "./models/delete-tags-type.js";
export { deleteWarmPoolTypeSchema, type DeleteWarmPoolType } from "./models/delete-warm-pool-type.js";
export { DeletionProtection, deletionProtectionSchema } from "./models/deletion-protection.js";
export {
  DeletionProtectionVariantEehtrr,
  deletionProtectionVariantEehtrrSchema,
} from "./models/deletion-protection-variant-eehtrr.js";
export {
  describeAccountLimitsAnswerSchema,
  type DescribeAccountLimitsAnswer,
} from "./models/describe-account-limits-answer.js";
export {
  describeAccountSettingsAnswerSchema,
  type DescribeAccountSettingsAnswer,
} from "./models/describe-account-settings-answer.js";
export {
  describeAccountSettingsTypeSchema,
  type DescribeAccountSettingsType,
} from "./models/describe-account-settings-type.js";
export {
  describeAdjustmentTypesAnswerSchema,
  type DescribeAdjustmentTypesAnswer,
} from "./models/describe-adjustment-types-answer.js";
export {
  describeAutoScalingInstancesTypeSchema,
  type DescribeAutoScalingInstancesType,
} from "./models/describe-auto-scaling-instances-type.js";
export {
  describeAutoScalingNotificationTypesAnswerSchema,
  type DescribeAutoScalingNotificationTypesAnswer,
} from "./models/describe-auto-scaling-notification-types-answer.js";
export {
  describeInstanceRefreshesAnswerSchema,
  type DescribeInstanceRefreshesAnswer,
} from "./models/describe-instance-refreshes-answer.js";
export {
  describeInstanceRefreshesTypeSchema,
  type DescribeInstanceRefreshesType,
} from "./models/describe-instance-refreshes-type.js";
export {
  describeLifecycleHookTypesAnswerSchema,
  type DescribeLifecycleHookTypesAnswer,
} from "./models/describe-lifecycle-hook-types-answer.js";
export {
  describeLifecycleHooksAnswerSchema,
  type DescribeLifecycleHooksAnswer,
} from "./models/describe-lifecycle-hooks-answer.js";
export {
  describeLifecycleHooksTypeSchema,
  type DescribeLifecycleHooksType,
} from "./models/describe-lifecycle-hooks-type.js";
export {
  describeLoadBalancerTargetGroupsRequestSchema,
  type DescribeLoadBalancerTargetGroupsRequest,
} from "./models/describe-load-balancer-target-groups-request.js";
export {
  describeLoadBalancerTargetGroupsResponseSchema,
  type DescribeLoadBalancerTargetGroupsResponse,
} from "./models/describe-load-balancer-target-groups-response.js";
export {
  describeLoadBalancersRequestSchema,
  type DescribeLoadBalancersRequest,
} from "./models/describe-load-balancers-request.js";
export {
  describeLoadBalancersResponseSchema,
  type DescribeLoadBalancersResponse,
} from "./models/describe-load-balancers-response.js";
export {
  describeMetricCollectionTypesAnswerSchema,
  type DescribeMetricCollectionTypesAnswer,
} from "./models/describe-metric-collection-types-answer.js";
export {
  describeNotificationConfigurationsAnswerSchema,
  type DescribeNotificationConfigurationsAnswer,
} from "./models/describe-notification-configurations-answer.js";
export {
  describeNotificationConfigurationsTypeSchema,
  type DescribeNotificationConfigurationsType,
} from "./models/describe-notification-configurations-type.js";
export { describePoliciesTypeSchema, type DescribePoliciesType } from "./models/describe-policies-type.js";
export {
  describeScalingActivitiesTypeSchema,
  type DescribeScalingActivitiesType,
} from "./models/describe-scaling-activities-type.js";
export {
  describeScalingPlanResourcesRequestSchema,
  type DescribeScalingPlanResourcesRequest,
} from "./models/describe-scaling-plan-resources-request.js";
export {
  describeScalingPlanResourcesResponseSchema,
  type DescribeScalingPlanResourcesResponse,
} from "./models/describe-scaling-plan-resources-response.js";
export {
  describeScalingPlansRequestSchema,
  type DescribeScalingPlansRequest,
} from "./models/describe-scaling-plans-request.js";
export {
  describeScalingPlansResponseSchema,
  type DescribeScalingPlansResponse,
} from "./models/describe-scaling-plans-response.js";
export {
  describeScheduledActionsTypeSchema,
  type DescribeScheduledActionsType,
} from "./models/describe-scheduled-actions-type.js";
export { describeTagsTypeSchema, type DescribeTagsType } from "./models/describe-tags-type.js";
export {
  describeTerminationPolicyTypesAnswerSchema,
  type DescribeTerminationPolicyTypesAnswer,
} from "./models/describe-termination-policy-types-answer.js";
export {
  describeTrafficSourcesRequestSchema,
  type DescribeTrafficSourcesRequest,
} from "./models/describe-traffic-sources-request.js";
export {
  describeTrafficSourcesResponseSchema,
  type DescribeTrafficSourcesResponse,
} from "./models/describe-traffic-sources-response.js";
export {
  describeWarmPoolAnswerSchema,
  type DescribeWarmPoolAnswer,
} from "./models/describe-warm-pool-answer.js";
export { describeWarmPoolTypeSchema, type DescribeWarmPoolType } from "./models/describe-warm-pool-type.js";
export { desiredConfigurationSchema, type DesiredConfiguration } from "./models/desired-configuration.js";
export { detachInstancesAnswerSchema, type DetachInstancesAnswer } from "./models/detach-instances-answer.js";
export { detachInstancesQuerySchema, type DetachInstancesQuery } from "./models/detach-instances-query.js";
export {
  detachLoadBalancerTargetGroupsTypeSchema,
  type DetachLoadBalancerTargetGroupsType,
} from "./models/detach-load-balancer-target-groups-type.js";
export {
  detachLoadBalancersTypeSchema,
  type DetachLoadBalancersType,
} from "./models/detach-load-balancers-type.js";
export {
  detachTrafficSourcesTypeSchema,
  type DetachTrafficSourcesType,
} from "./models/detach-traffic-sources-type.js";
export {
  disableMetricsCollectionQuerySchema,
  type DisableMetricsCollectionQuery,
} from "./models/disable-metrics-collection-query.js";
export { distributionSegmentSchema, type DistributionSegment } from "./models/distribution-segment.js";
export { ebsSchema, type Ebs } from "./models/ebs.js";
export {
  enableMetricsCollectionQuerySchema,
  type EnableMetricsCollectionQuery,
} from "./models/enable-metrics-collection-query.js";
export { enabledMetricSchema, type EnabledMetric } from "./models/enabled-metric.js";
export { enterStandbyAnswerSchema, type EnterStandbyAnswer } from "./models/enter-standby-answer.js";
export { enterStandbyQuerySchema, type EnterStandbyQuery } from "./models/enter-standby-query.js";
export { executePolicyTypeSchema, type ExecutePolicyType } from "./models/execute-policy-type.js";
export { exitStandbyAnswerSchema, type ExitStandbyAnswer } from "./models/exit-standby-answer.js";
export { exitStandbyQuerySchema, type ExitStandbyQuery } from "./models/exit-standby-query.js";
export {
  failedScheduledUpdateGroupActionRequestSchema,
  type FailedScheduledUpdateGroupActionRequest,
} from "./models/failed-scheduled-update-group-action-request.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { ForecastDataType, forecastDataTypeSchema } from "./models/forecast-data-type.js";
export {
  getPredictiveScalingForecastAnswerSchema,
  type GetPredictiveScalingForecastAnswer,
} from "./models/get-predictive-scaling-forecast-answer.js";
export {
  getPredictiveScalingForecastTypeSchema,
  type GetPredictiveScalingForecastType,
} from "./models/get-predictive-scaling-forecast-type.js";
export {
  getScalingPlanResourceForecastDataRequestSchema,
  type GetScalingPlanResourceForecastDataRequest,
} from "./models/get-scaling-plan-resource-forecast-data-request.js";
export {
  getScalingPlanResourceForecastDataResponseSchema,
  type GetScalingPlanResourceForecastDataResponse,
} from "./models/get-scaling-plan-resource-forecast-data-response.js";
export { HttpEndpoint, httpEndpointSchema } from "./models/http-endpoint.js";
export { HttpTokens, httpTokensSchema } from "./models/http-tokens.js";
export {
  idempotentCallInProgressFaultSchema,
  type IdempotentCallInProgressFault,
} from "./models/idempotent-call-in-progress-fault.js";
export {
  idempotentCallInProgressFaultErrorSchema,
  type IdempotentCallInProgressFaultError,
} from "./models/idempotent-call-in-progress-fault-error.js";
export {
  idempotentParameterMismatchErrorSchema,
  type IdempotentParameterMismatchError,
} from "./models/idempotent-parameter-mismatch-error.js";
export {
  idempotentParameterMismatchErrorErrorSchema,
  type IdempotentParameterMismatchErrorError,
} from "./models/idempotent-parameter-mismatch-error-error.js";
export {
  ImpairedZoneHealthCheckBehavior,
  impairedZoneHealthCheckBehaviorSchema,
} from "./models/impaired-zone-health-check-behavior.js";
export { instanceSchema, type Instance } from "./models/instance.js";
export { instanceCollectionSchema, type InstanceCollection } from "./models/instance-collection.js";
export { InstanceGeneration, instanceGenerationSchema } from "./models/instance-generation.js";
export {
  instanceLifecyclePolicySchema,
  type InstanceLifecyclePolicy,
} from "./models/instance-lifecycle-policy.js";
export {
  instanceMaintenancePolicySchema,
  type InstanceMaintenancePolicy,
} from "./models/instance-maintenance-policy.js";
export {
  instanceMetadataOptionsSchema,
  type InstanceMetadataOptions,
} from "./models/instance-metadata-options.js";
export { instanceMonitoringSchema, type InstanceMonitoring } from "./models/instance-monitoring.js";
export { instanceRefreshSchema, type InstanceRefresh } from "./models/instance-refresh.js";
export {
  instanceRefreshInProgressFaultSchema,
  type InstanceRefreshInProgressFault,
} from "./models/instance-refresh-in-progress-fault.js";
export {
  instanceRefreshInProgressFaultErrorSchema,
  type InstanceRefreshInProgressFaultError,
} from "./models/instance-refresh-in-progress-fault-error.js";
export {
  instanceRefreshLivePoolProgressSchema,
  type InstanceRefreshLivePoolProgress,
} from "./models/instance-refresh-live-pool-progress.js";
export {
  instanceRefreshProgressDetailsSchema,
  type InstanceRefreshProgressDetails,
} from "./models/instance-refresh-progress-details.js";
export {
  instanceRefreshWarmPoolProgressSchema,
  type InstanceRefreshWarmPoolProgress,
} from "./models/instance-refresh-warm-pool-progress.js";
export { instanceRequirementsSchema, type InstanceRequirements } from "./models/instance-requirements.js";
export { instanceReusePolicySchema, type InstanceReusePolicy } from "./models/instance-reuse-policy.js";
export { instancesDistributionSchema, type InstancesDistribution } from "./models/instances-distribution.js";
export {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "./models/internal-service-exception.js";
export {
  internalServiceExceptionErrorSchema,
  type InternalServiceExceptionError,
} from "./models/internal-service-exception-error.js";
export { invalidNextTokenSchema, type InvalidNextToken } from "./models/invalid-next-token.js";
export {
  invalidNextTokenExceptionSchema,
  type InvalidNextTokenException,
} from "./models/invalid-next-token-exception.js";
export {
  invalidNextTokenExceptionErrorSchema,
  type InvalidNextTokenExceptionError,
} from "./models/invalid-next-token-exception-error.js";
export {
  invalidNextTokenErrorSchema,
  type InvalidNextTokenError,
} from "./models/invalid-next-token-error.js";
export { launchConfigurationSchema, type LaunchConfiguration } from "./models/launch-configuration.js";
export {
  launchConfigurationNameTypeSchema,
  type LaunchConfigurationNameType,
} from "./models/launch-configuration-name-type.js";
export {
  launchConfigurationNamesTypeSchema,
  type LaunchConfigurationNamesType,
} from "./models/launch-configuration-names-type.js";
export {
  launchConfigurationsTypeSchema,
  type LaunchConfigurationsType,
} from "./models/launch-configurations-type.js";
export { launchInstancesErrorSchema, type LaunchInstancesError } from "./models/launch-instances-error.js";
export {
  launchInstancesRequestSchema,
  type LaunchInstancesRequest,
} from "./models/launch-instances-request.js";
export { launchInstancesResultSchema, type LaunchInstancesResult } from "./models/launch-instances-result.js";
export { launchTemplateSchema, type LaunchTemplate } from "./models/launch-template.js";
export {
  launchTemplateOverridesSchema,
  type LaunchTemplateOverrides,
} from "./models/launch-template-overrides.js";
export {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./models/launch-template-specification.js";
export { lifecycleHookSchema, type LifecycleHook } from "./models/lifecycle-hook.js";
export {
  lifecycleHookSpecificationSchema,
  type LifecycleHookSpecification,
} from "./models/lifecycle-hook-specification.js";
export { LifecycleState, lifecycleStateSchema } from "./models/lifecycle-state.js";
export {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "./models/limit-exceeded-exception.js";
export {
  limitExceededExceptionErrorSchema,
  type LimitExceededExceptionError,
} from "./models/limit-exceeded-exception-error.js";
export { limitExceededFaultSchema, type LimitExceededFault } from "./models/limit-exceeded-fault.js";
export {
  limitExceededFaultErrorSchema,
  type LimitExceededFaultError,
} from "./models/limit-exceeded-fault-error.js";
export { loadBalancerStateSchema, type LoadBalancerState } from "./models/load-balancer-state.js";
export {
  loadBalancerTargetGroupStateSchema,
  type LoadBalancerTargetGroupState,
} from "./models/load-balancer-target-group-state.js";
export { loadForecastSchema, type LoadForecast } from "./models/load-forecast.js";
export { LocalStorage, localStorageSchema } from "./models/local-storage.js";
export { LocalStorageType, localStorageTypeSchema } from "./models/local-storage-type.js";
export {
  MaxCapacityBreachBehavior,
  maxCapacityBreachBehaviorSchema,
} from "./models/max-capacity-breach-behavior.js";
export {
  memoryGiBPerVCpuRequestSchema,
  type MemoryGiBPerVCpuRequest,
} from "./models/memory-gi-bper-vcpu-request.js";
export { memoryMiBRequestSchema, type MemoryMiBRequest } from "./models/memory-mi-brequest.js";
export { metricSchema, type Metric } from "./models/metric.js";
export { metricCollectionTypeSchema, type MetricCollectionType } from "./models/metric-collection-type.js";
export { metricDataQuerySchema, type MetricDataQuery } from "./models/metric-data-query.js";
export { metricDimensionSchema, type MetricDimension } from "./models/metric-dimension.js";
export { metricGranularityTypeSchema, type MetricGranularityType } from "./models/metric-granularity-type.js";
export { metricStatSchema, type MetricStat } from "./models/metric-stat.js";
export { mixedInstancesPolicySchema, type MixedInstancesPolicy } from "./models/mixed-instances-policy.js";
export { Mode, modeSchema } from "./models/mode.js";
export {
  networkBandwidthGbpsRequestSchema,
  type NetworkBandwidthGbpsRequest,
} from "./models/network-bandwidth-gbps-request.js";
export {
  networkInterfaceCountRequestSchema,
  type NetworkInterfaceCountRequest,
} from "./models/network-interface-count-request.js";
export {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./models/notification-configuration.js";
export {
  objectNotFoundExceptionSchema,
  type ObjectNotFoundException,
} from "./models/object-not-found-exception.js";
export {
  objectNotFoundExceptionErrorSchema,
  type ObjectNotFoundExceptionError,
} from "./models/object-not-found-exception-error.js";
export { operatorSchema, type Operator } from "./models/operator.js";
export {
  performanceFactorReferenceRequestSchema,
  type PerformanceFactorReferenceRequest,
} from "./models/performance-factor-reference-request.js";
export { policiesTypeSchema, type PoliciesType } from "./models/policies-type.js";
export { policyArnTypeSchema, type PolicyArnType } from "./models/policy-arn-type.js";
export { PoolState, poolStateSchema } from "./models/pool-state.js";
export { PoolStateVariantWqrdss, poolStateVariantWqrdssSchema } from "./models/pool-state-variant-wqrdss.js";
export {
  predefinedLoadMetricSpecificationSchema,
  type PredefinedLoadMetricSpecification,
} from "./models/predefined-load-metric-specification.js";
export {
  PredefinedLoadMetricType,
  predefinedLoadMetricTypeSchema,
} from "./models/predefined-load-metric-type.js";
export {
  predefinedMetricSpecificationSchema,
  type PredefinedMetricSpecification,
} from "./models/predefined-metric-specification.js";
export { PredefinedMetricType, predefinedMetricTypeSchema } from "./models/predefined-metric-type.js";
export {
  PredefinedMetricTypePredefinedMetricSpecification,
  predefinedMetricTypePredefinedMetricSpecificationSchema,
} from "./models/predefined-metric-type-predefined-metric-specification.js";
export {
  PredefinedMetricTypePredictiveScalingPredefinedLoadMetric,
  predefinedMetricTypePredictiveScalingPredefinedLoadMetricSchema,
} from "./models/predefined-metric-type-predictive-scaling-predefined-load-metric.js";
export {
  PredefinedMetricTypePredictiveScalingPredefinedMetricPair,
  predefinedMetricTypePredictiveScalingPredefinedMetricPairSchema,
} from "./models/predefined-metric-type-predictive-scaling-predefined-metric-pair.js";
export {
  PredefinedMetricTypePredictiveScalingPredefinedScalingMetric,
  predefinedMetricTypePredictiveScalingPredefinedScalingMetricSchema,
} from "./models/predefined-metric-type-predictive-scaling-predefined-scaling-metric.js";
export {
  predefinedScalingMetricSpecificationSchema,
  type PredefinedScalingMetricSpecification,
} from "./models/predefined-scaling-metric-specification.js";
export {
  PredefinedScalingMetricType,
  predefinedScalingMetricTypeSchema,
} from "./models/predefined-scaling-metric-type.js";
export {
  predictiveScalingConfigurationSchema,
  type PredictiveScalingConfiguration,
} from "./models/predictive-scaling-configuration.js";
export {
  predictiveScalingCustomizedCapacityMetricSchema,
  type PredictiveScalingCustomizedCapacityMetric,
} from "./models/predictive-scaling-customized-capacity-metric.js";
export {
  predictiveScalingCustomizedLoadMetricSchema,
  type PredictiveScalingCustomizedLoadMetric,
} from "./models/predictive-scaling-customized-load-metric.js";
export {
  predictiveScalingCustomizedScalingMetricSchema,
  type PredictiveScalingCustomizedScalingMetric,
} from "./models/predictive-scaling-customized-scaling-metric.js";
export {
  PredictiveScalingMaxCapacityBehavior,
  predictiveScalingMaxCapacityBehaviorSchema,
} from "./models/predictive-scaling-max-capacity-behavior.js";
export {
  predictiveScalingMetricSpecificationSchema,
  type PredictiveScalingMetricSpecification,
} from "./models/predictive-scaling-metric-specification.js";
export { PredictiveScalingMode, predictiveScalingModeSchema } from "./models/predictive-scaling-mode.js";
export {
  predictiveScalingPredefinedLoadMetricSchema,
  type PredictiveScalingPredefinedLoadMetric,
} from "./models/predictive-scaling-predefined-load-metric.js";
export {
  predictiveScalingPredefinedMetricPairSchema,
  type PredictiveScalingPredefinedMetricPair,
} from "./models/predictive-scaling-predefined-metric-pair.js";
export {
  predictiveScalingPredefinedMetricPairAutoScalingPolicyApiSchema,
  type PredictiveScalingPredefinedMetricPairAutoScalingPolicyApi,
} from "./models/predictive-scaling-predefined-metric-pair-auto-scaling-policy-api.js";
export {
  predictiveScalingPredefinedScalingMetricSchema,
  type PredictiveScalingPredefinedScalingMetric,
} from "./models/predictive-scaling-predefined-scaling-metric.js";
export { processTypeSchema, type ProcessType } from "./models/process-type.js";
export { processesTypeSchema, type ProcessesType } from "./models/processes-type.js";
export {
  putAccountSettingTypeSchema,
  type PutAccountSettingType,
} from "./models/put-account-setting-type.js";
export { putLifecycleHookTypeSchema, type PutLifecycleHookType } from "./models/put-lifecycle-hook-type.js";
export {
  putNotificationConfigurationTypeSchema,
  type PutNotificationConfigurationType,
} from "./models/put-notification-configuration-type.js";
export { putScalingPolicyTypeSchema, type PutScalingPolicyType } from "./models/put-scaling-policy-type.js";
export {
  putScheduledUpdateGroupActionTypeSchema,
  type PutScheduledUpdateGroupActionType,
} from "./models/put-scheduled-update-group-action-type.js";
export { putWarmPoolTypeSchema, type PutWarmPoolType } from "./models/put-warm-pool-type.js";
export {
  recordLifecycleActionHeartbeatTypeSchema,
  type RecordLifecycleActionHeartbeatType,
} from "./models/record-lifecycle-action-heartbeat-type.js";
export { refreshPreferencesSchema, type RefreshPreferences } from "./models/refresh-preferences.js";
export {
  resourceContentionFaultSchema,
  type ResourceContentionFault,
} from "./models/resource-contention-fault.js";
export {
  resourceContentionFaultErrorSchema,
  type ResourceContentionFaultError,
} from "./models/resource-contention-fault-error.js";
export { resourceInUseFaultSchema, type ResourceInUseFault } from "./models/resource-in-use-fault.js";
export {
  resourceInUseFaultErrorSchema,
  type ResourceInUseFaultError,
} from "./models/resource-in-use-fault-error.js";
export { retentionTriggersSchema, type RetentionTriggers } from "./models/retention-triggers.js";
export { RetryStrategy, retryStrategySchema } from "./models/retry-strategy.js";
export { rollbackDetailsSchema, type RollbackDetails } from "./models/rollback-details.js";
export {
  rollbackInstanceRefreshAnswerSchema,
  type RollbackInstanceRefreshAnswer,
} from "./models/rollback-instance-refresh-answer.js";
export {
  rollbackInstanceRefreshTypeSchema,
  type RollbackInstanceRefreshType,
} from "./models/rollback-instance-refresh-type.js";
export { ScalableDimension, scalableDimensionSchema } from "./models/scalable-dimension.js";
export {
  ScalableDimensionAutoScalingScalingPlanApi,
  scalableDimensionAutoScalingScalingPlanApiSchema,
} from "./models/scalable-dimension-auto-scaling-scaling-plan-api.js";
export {
  ScalableDimensionGetScalingPlanResourceForecastDataRequest,
  scalableDimensionGetScalingPlanResourceForecastDataRequestSchema,
} from "./models/scalable-dimension-get-scaling-plan-resource-forecast-data-request.js";
export {
  ScaleInProtectedInstances,
  scaleInProtectedInstancesSchema,
} from "./models/scale-in-protected-instances.js";
export {
  scalingActivityInProgressFaultSchema,
  type ScalingActivityInProgressFault,
} from "./models/scaling-activity-in-progress-fault.js";
export {
  scalingActivityInProgressFaultErrorSchema,
  type ScalingActivityInProgressFaultError,
} from "./models/scaling-activity-in-progress-fault-error.js";
export { scalingInstructionSchema, type ScalingInstruction } from "./models/scaling-instruction.js";
export { scalingPlanSchema, type ScalingPlan } from "./models/scaling-plan.js";
export { scalingPlanResourceSchema, type ScalingPlanResource } from "./models/scaling-plan-resource.js";
export { scalingPolicySchema, type ScalingPolicy } from "./models/scaling-policy.js";
export {
  ScalingPolicyUpdateBehavior,
  scalingPolicyUpdateBehaviorSchema,
} from "./models/scaling-policy-update-behavior.js";
export { scalingProcessQuerySchema, type ScalingProcessQuery } from "./models/scaling-process-query.js";
export { ScalingStatusCode, scalingStatusCodeSchema } from "./models/scaling-status-code.js";
export { scheduledActionsTypeSchema, type ScheduledActionsType } from "./models/scheduled-actions-type.js";
export {
  scheduledUpdateGroupActionSchema,
  type ScheduledUpdateGroupAction,
} from "./models/scheduled-update-group-action.js";
export {
  scheduledUpdateGroupActionRequestSchema,
  type ScheduledUpdateGroupActionRequest,
} from "./models/scheduled-update-group-action-request.js";
export { ServiceNamespace, serviceNamespaceSchema } from "./models/service-namespace.js";
export {
  ServiceNamespaceGetScalingPlanResourceForecastDataRequest,
  serviceNamespaceGetScalingPlanResourceForecastDataRequestSchema,
} from "./models/service-namespace-get-scaling-plan-resource-forecast-data-request.js";
export {
  setDesiredCapacityTypeSchema,
  type SetDesiredCapacityType,
} from "./models/set-desired-capacity-type.js";
export {
  setInstanceHealthQuerySchema,
  type SetInstanceHealthQuery,
} from "./models/set-instance-health-query.js";
export {
  setInstanceProtectionQuerySchema,
  type SetInstanceProtectionQuery,
} from "./models/set-instance-protection-query.js";
export { StandbyInstances, standbyInstancesSchema } from "./models/standby-instances.js";
export {
  startInstanceRefreshAnswerSchema,
  type StartInstanceRefreshAnswer,
} from "./models/start-instance-refresh-answer.js";
export {
  startInstanceRefreshTypeSchema,
  type StartInstanceRefreshType,
} from "./models/start-instance-refresh-type.js";
export { Statistic, statisticSchema } from "./models/statistic.js";
export {
  StatisticCustomizedLoadMetricSpecification,
  statisticCustomizedLoadMetricSpecificationSchema,
} from "./models/statistic-customized-load-metric-specification.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusCode, statusCodeSchema } from "./models/status-code.js";
export {
  StatusCodeAutoScalingScalingPlanApi,
  statusCodeAutoScalingScalingPlanApiSchema,
} from "./models/status-code-auto-scaling-scaling-plan-api.js";
export {
  StatusAutoScalingOperationsApi,
  statusAutoScalingOperationsApiSchema,
} from "./models/status-auto-scaling-operations-api.js";
export { stepAdjustmentSchema, type StepAdjustment } from "./models/step-adjustment.js";
export { Strategy, strategySchema } from "./models/strategy.js";
export { StrategyVariantEcewff, strategyVariantEcewffSchema } from "./models/strategy-variant-ecewff.js";
export { suspendedProcessSchema, type SuspendedProcess } from "./models/suspended-process.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagDescriptionSchema, type TagDescription } from "./models/tag-description.js";
export { tagFilterSchema, type TagFilter } from "./models/tag-filter.js";
export { tagsTypeSchema, type TagsType } from "./models/tags-type.js";
export { TargetCapacityType, targetCapacityTypeSchema } from "./models/target-capacity-type.js";
export {
  targetTrackingConfigurationSchema,
  type TargetTrackingConfiguration,
} from "./models/target-tracking-configuration.js";
export {
  targetTrackingMetricDataQuerySchema,
  type TargetTrackingMetricDataQuery,
} from "./models/target-tracking-metric-data-query.js";
export {
  targetTrackingMetricStatSchema,
  type TargetTrackingMetricStat,
} from "./models/target-tracking-metric-stat.js";
export { TerminateHookAbandon, terminateHookAbandonSchema } from "./models/terminate-hook-abandon.js";
export {
  terminateInstanceInAutoScalingGroupTypeSchema,
  type TerminateInstanceInAutoScalingGroupType,
} from "./models/terminate-instance-in-auto-scaling-group-type.js";
export {
  totalLocalStorageGbRequestSchema,
  type TotalLocalStorageGbRequest,
} from "./models/total-local-storage-gb-request.js";
export {
  trafficSourceIdentifierSchema,
  type TrafficSourceIdentifier,
} from "./models/traffic-source-identifier.js";
export { trafficSourceStateSchema, type TrafficSourceState } from "./models/traffic-source-state.js";
export {
  updateAutoScalingGroupTypeSchema,
  type UpdateAutoScalingGroupType,
} from "./models/update-auto-scaling-group-type.js";
export {
  updateScalingPlanRequestSchema,
  type UpdateScalingPlanRequest,
} from "./models/update-scaling-plan-request.js";
export { vCpuCountRequestSchema, type VCpuCountRequest } from "./models/vcpu-count-request.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { warmPoolConfigurationSchema, type WarmPoolConfiguration } from "./models/warm-pool-configuration.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAutoScalingScalingPlanApi,
  xAmzTargetAutoScalingScalingPlanApiSchema,
} from "./models/xamz-target-auto-scaling-scaling-plan-api.js";
export {
  XAmzTargetDeleteScalingPlan,
  xAmzTargetDeleteScalingPlanSchema,
} from "./models/xamz-target-delete-scaling-plan.js";
export {
  XAmzTargetDescribeScalingPlans,
  xAmzTargetDescribeScalingPlansSchema,
} from "./models/xamz-target-describe-scaling-plans.js";
export {
  XAmzTargetGetScalingPlanResourceForecastData,
  xAmzTargetGetScalingPlanResourceForecastDataSchema,
} from "./models/xamz-target-get-scaling-plan-resource-forecast-data.js";
export {
  XAmzTargetUpdateScalingPlan,
  xAmzTargetUpdateScalingPlanSchema,
} from "./models/xamz-target-update-scaling-plan.js";

export {
  CoreError as AmazonEc2AutoScalingError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
