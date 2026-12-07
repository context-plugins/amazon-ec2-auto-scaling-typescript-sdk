import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoscalingPlansScalingPolicySchema,
  type AutoscalingPlansScalingPolicy,
} from "./autoscaling-plans-scaling-policy.js";
import { scalableDimensionSchema, type ScalableDimension } from "./scalable-dimension.js";
import { scalingStatusCodeSchema, type ScalingStatusCode } from "./scaling-status-code.js";
import { serviceNamespaceSchema, type ServiceNamespace } from "./service-namespace.js";

export type ScalingPlanResource = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /** The version number of the scaling plan. */
  scalingPlanVersion: number;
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
   * The scalable dimension for the resource. autoscaling:autoScalingGroup:DesiredCapacity - The
   * desired capacity of an Auto Scaling group. ecs:service:DesiredCount - The desired task count of
   * an ECS service. ec2:spot-fleet-request:TargetCapacity - The target capacity of a Spot Fleet
   * request. dynamodb:table:ReadCapacityUnits - The provisioned read capacity for a DynamoDB table.
   * dynamodb:table:WriteCapacityUnits - The provisioned write capacity for a DynamoDB table.
   * dynamodb:index:ReadCapacityUnits - The provisioned read capacity for a DynamoDB global
   * secondary index. dynamodb:index:WriteCapacityUni
   */
  scalableDimension: ScalableDimension;
  /** The scaling policies. */
  scalingPolicies?: AutoscalingPlansScalingPolicy[];
  /**
   * The scaling status of the resource. Active - The scaling configuration is active. Inactive -
   * The scaling configuration is not active because the scaling plan is being created or the
   * scaling configuration could not be applied. Check the status message for more information.
   * PartiallyActive - The scaling configuration is partially active because the scaling plan is
   * being created or deleted or the scaling configuration could not be fully applied. Check the
   * status message for more information.
   */
  scalingStatusCode: ScalingStatusCode;
  /** A simple message about the current scaling status of the resource. */
  scalingStatusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingPlanResourceSchema: Schema<ScalingPlanResource> = s.object<ScalingPlanResource>(
  {
    scalingPlanName: s.string(),
    scalingPlanVersion: s.int(),
    serviceNamespace: serviceNamespaceSchema,
    resourceId: s.string(),
    scalableDimension: scalableDimensionSchema,
    scalingPolicies: s.optional(s.array(s.lazy(() => autoscalingPlansScalingPolicySchema))),
    scalingStatusCode: scalingStatusCodeSchema,
    scalingStatusMessage: s.optional(s.string()),
    _keysMap: {
      scalingPlanName: "ScalingPlanName",
      scalingPlanVersion: "ScalingPlanVersion",
      serviceNamespace: "ServiceNamespace",
      resourceId: "ResourceId",
      scalableDimension: "ScalableDimension",
      scalingPolicies: "ScalingPolicies",
      scalingStatusCode: "ScalingStatusCode",
      scalingStatusMessage: "ScalingStatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
