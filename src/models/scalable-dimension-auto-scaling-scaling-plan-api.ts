import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scalable dimension associated with the resource. autoscaling:autoScalingGroup:DesiredCapacity
 * - The desired capacity of an Auto Scaling group. ecs:service:DesiredCount - The desired task
 * count of an ECS service. ec2:spot-fleet-request:TargetCapacity - The target capacity of a Spot
 * Fleet request. dynamodb:table:ReadCapacityUnits - The provisioned read capacity for a DynamoDB
 * table. dynamodb:table:WriteCapacityUnits - The provisioned write capacity for a DynamoDB table.
 * dynamodb:index:ReadCapacityUnits - The provisioned read capacity for a DynamoDB global secondary
 * index. dynamodb:index:Writ
 */
export const ScalableDimensionAutoScalingScalingPlanApi = {
  AutoscalingAutoScalingGroupDesiredCapacity: "autoscaling:autoScalingGroup:DesiredCapacity",
  EcsServiceDesiredCount: "ecs:service:DesiredCount",
  Ec2SpotFleetRequestTargetCapacity: "ec2:spot-fleet-request:TargetCapacity",
  RdsClusterReadReplicaCount: "rds:cluster:ReadReplicaCount",
  DynamodbTableReadCapacityUnits: "dynamodb:table:ReadCapacityUnits",
  DynamodbTableWriteCapacityUnits: "dynamodb:table:WriteCapacityUnits",
  DynamodbIndexReadCapacityUnits: "dynamodb:index:ReadCapacityUnits",
  DynamodbIndexWriteCapacityUnits: "dynamodb:index:WriteCapacityUnits",
} as const;
export type ScalableDimensionAutoScalingScalingPlanApi =
  | (typeof ScalableDimensionAutoScalingScalingPlanApi)[keyof typeof ScalableDimensionAutoScalingScalingPlanApi]
  | (string & {});

export const scalableDimensionAutoScalingScalingPlanApiSchema: EnumSchema<ScalableDimensionAutoScalingScalingPlanApi> =
  s.enumOf<ScalableDimensionAutoScalingScalingPlanApi>(ScalableDimensionAutoScalingScalingPlanApi);
