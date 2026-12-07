import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoscalingPlansTargetTrackingConfigurationSchema,
  type AutoscalingPlansTargetTrackingConfiguration,
} from "./autoscaling-plans-target-tracking-configuration.js";
import {
  customizedLoadMetricSpecificationSchema,
  type CustomizedLoadMetricSpecification,
} from "./customized-load-metric-specification.js";
import {
  predefinedLoadMetricSpecificationSchema,
  type PredefinedLoadMetricSpecification,
} from "./predefined-load-metric-specification.js";
import {
  predictiveScalingMaxCapacityBehaviorSchema,
  type PredictiveScalingMaxCapacityBehavior,
} from "./predictive-scaling-max-capacity-behavior.js";
import { predictiveScalingModeSchema, type PredictiveScalingMode } from "./predictive-scaling-mode.js";
import {
  scalableDimensionAutoScalingScalingPlanApiSchema,
  type ScalableDimensionAutoScalingScalingPlanApi,
} from "./scalable-dimension-auto-scaling-scaling-plan-api.js";
import {
  scalingPolicyUpdateBehaviorSchema,
  type ScalingPolicyUpdateBehavior,
} from "./scaling-policy-update-behavior.js";
import { serviceNamespaceSchema, type ServiceNamespace } from "./service-namespace.js";

export type ScalingInstruction = {
  /** The namespace of the AWS service. */
  serviceNamespace: ServiceNamespace;
  /**
   * The ID of the resource. This string consists of the resource type and unique identifier. Auto
   * Scaling group - The resource type is autoScalingGroup and the unique identifier is the name of
   * the Auto Scaling group. Example: autoScalingGroup/my-asg. ECS service - The resource type is
   * service and the unique identifier is the cluster name and service name. Example:
   * service/default/sample-webapp. Spot Fleet request - The resource type is spot-fleet-request and
   * the unique identifier is the Spot Fleet request ID. Example:
   * spot-fleet-request/sfr-73fbd2ce-aa30-494c-8788-1cee4EXAMPLE. DynamoDB table - Th
   */
  resourceId: string;
  /**
   * The scalable dimension associated with the resource.
   * autoscaling:autoScalingGroup:DesiredCapacity - The desired capacity of an Auto Scaling group.
   * ecs:service:DesiredCount - The desired task count of an ECS service.
   * ec2:spot-fleet-request:TargetCapacity - The target capacity of a Spot Fleet request.
   * dynamodb:table:ReadCapacityUnits - The provisioned read capacity for a DynamoDB table.
   * dynamodb:table:WriteCapacityUnits - The provisioned write capacity for a DynamoDB table.
   * dynamodb:index:ReadCapacityUnits - The provisioned read capacity for a DynamoDB global
   * secondary index. dynamodb:index:Writ
   */
  scalableDimension: ScalableDimensionAutoScalingScalingPlanApi;
  /** The minimum capacity of the resource. */
  minCapacity: number;
  /**
   * The maximum capacity of the resource. The exception to this upper limit is if you specify a
   * non-default setting for PredictiveScalingMaxCapacityBehavior.
   */
  maxCapacity: number;
  /**
   * The target tracking configurations (up to 10). Each of these structures must specify a unique
   * scaling metric and a target value for the metric.
   */
  targetTrackingConfigurations: AutoscalingPlansTargetTrackingConfiguration[];
  predefinedLoadMetricSpecification?: PredefinedLoadMetricSpecification;
  customizedLoadMetricSpecification?: CustomizedLoadMetricSpecification;
  /**
   * The amount of time, in seconds, to buffer the run time of scheduled scaling actions when
   * scaling out. For example, if the forecast says to add capacity at 10:00 AM, and the buffer time
   * is 5 minutes, then the run time of the corresponding scheduled scaling action will be 9:55 AM.
   * The intention is to give resources time to be provisioned. For example, it can take a few
   * minutes to launch an EC2 instance. The actual amount of time required depends on several
   * factors, such as the size of the instance and whether there are startup scripts to complete.
   * The value must be less than the forecast interva
   */
  scheduledActionBufferTime?: number;
  /**
   * Defines the behavior that should be applied if the forecast capacity approaches or exceeds the
   * maximum capacity specified for the resource. The default value is
   * SetForecastCapacityToMaxCapacity. The following are possible values:
   * SetForecastCapacityToMaxCapacity - AWS Auto Scaling cannot scale resource capacity higher than
   * the maximum capacity. The maximum capacity is enforced as a hard limit.
   * SetMaxCapacityToForecastCapacity - AWS Auto Scaling may scale resource capacity higher than the
   * maximum capacity to equal but not exceed forecast capacity. SetMaxCapacityAboveForecastCapacity
   * - AWS Auto
   */
  predictiveScalingMaxCapacityBehavior?: PredictiveScalingMaxCapacityBehavior;
  /**
   * The size of the capacity buffer to use when the forecast capacity is close to or exceeds the
   * maximum capacity. The value is specified as a percentage relative to the forecast capacity. For
   * example, if the buffer is 10, this means a 10 percent buffer, such that if the forecast
   * capacity is 50, and the maximum capacity is 40, then the effective maximum capacity is 55. Only
   * valid when configuring predictive scaling. Required if the PredictiveScalingMaxCapacityBehavior
   * is set to SetMaxCapacityAboveForecastCapacity, and cannot be used otherwise. The range is
   * 1-100.
   */
  predictiveScalingMaxCapacityBuffer?: number;
  /**
   * The predictive scaling mode. The default value is ForecastAndScale. Otherwise, AWS Auto Scaling
   * forecasts capacity but does not create any scheduled scaling actions based on the capacity
   * forecast.
   */
  predictiveScalingMode?: PredictiveScalingMode;
  /**
   * Controls whether a resource's externally created scaling policies are kept or replaced. The
   * default value is KeepExternalPolicies. If the parameter is set to ReplaceExternalPolicies, any
   * scaling policies that are external to AWS Auto Scaling are deleted and new target tracking
   * scaling policies created. Only valid when configuring dynamic scaling. Condition: The number of
   * existing policies to be replaced must be less than or equal to 50. If there are more than 50
   * policies to be replaced, AWS Auto Scaling keeps all existing policies and does not create new
   * ones.
   */
  scalingPolicyUpdateBehavior?: ScalingPolicyUpdateBehavior;
  /**
   * Controls whether dynamic scaling by AWS Auto Scaling is disabled. When dynamic scaling is
   * enabled, AWS Auto Scaling creates target tracking scaling policies based on the specified
   * target tracking configurations. The default is enabled (false).
   */
  disableDynamicScaling?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingInstructionSchema: Schema<ScalingInstruction> = s.object<ScalingInstruction>(
  {
    serviceNamespace: serviceNamespaceSchema,
    resourceId: s.string(),
    scalableDimension: scalableDimensionAutoScalingScalingPlanApiSchema,
    minCapacity: s.int(),
    maxCapacity: s.int(),
    targetTrackingConfigurations: s.array(s.lazy(() => autoscalingPlansTargetTrackingConfigurationSchema)),
    predefinedLoadMetricSpecification: s.optional(s.lazy(() => predefinedLoadMetricSpecificationSchema)),
    customizedLoadMetricSpecification: s.optional(s.lazy(() => customizedLoadMetricSpecificationSchema)),
    scheduledActionBufferTime: s.optional(s.int()),
    predictiveScalingMaxCapacityBehavior: s.optional(
      s.lazy(() => predictiveScalingMaxCapacityBehaviorSchema),
    ),
    predictiveScalingMaxCapacityBuffer: s.optional(s.int()),
    predictiveScalingMode: s.optional(s.lazy(() => predictiveScalingModeSchema)),
    scalingPolicyUpdateBehavior: s.optional(s.lazy(() => scalingPolicyUpdateBehaviorSchema)),
    disableDynamicScaling: s.optional(s.boolean()),
    _keysMap: {
      serviceNamespace: "ServiceNamespace",
      resourceId: "ResourceId",
      scalableDimension: "ScalableDimension",
      minCapacity: "MinCapacity",
      maxCapacity: "MaxCapacity",
      targetTrackingConfigurations: "TargetTrackingConfigurations",
      predefinedLoadMetricSpecification: "PredefinedLoadMetricSpecification",
      customizedLoadMetricSpecification: "CustomizedLoadMetricSpecification",
      scheduledActionBufferTime: "ScheduledActionBufferTime",
      predictiveScalingMaxCapacityBehavior: "PredictiveScalingMaxCapacityBehavior",
      predictiveScalingMaxCapacityBuffer: "PredictiveScalingMaxCapacityBuffer",
      predictiveScalingMode: "PredictiveScalingMode",
      scalingPolicyUpdateBehavior: "ScalingPolicyUpdateBehavior",
      disableDynamicScaling: "DisableDynamicScaling",
    },
  },
  { additionalProperties: s.json() },
);
