import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scalable dimension for the resource. autoscaling:autoScalingGroup:DesiredCapacity - The
 * desired capacity of an Auto Scaling group. ecs:service:DesiredCount - The desired task count of
 * an ECS service. ec2:spot-fleet-request:TargetCapacity - The target capacity of a Spot Fleet
 * request. dynamodb:table:ReadCapacityUnits - The provisioned read capacity for a DynamoDB table.
 * dynamodb:table:WriteCapacityUnits - The provisioned write capacity for a DynamoDB table.
 * dynamodb:index:ReadCapacityUnits - The provisioned read capacity for a DynamoDB global secondary
 * index. dynamodb:index:WriteCapacityUni
 */
export const ScalableDimension = {
  AutoscalingAutoScalingGroupDesiredCapacity: "autoscaling:autoScalingGroup:DesiredCapacity",
  EcsServiceDesiredCount: "ecs:service:DesiredCount",
  Ec2SpotFleetRequestTargetCapacity: "ec2:spot-fleet-request:TargetCapacity",
  RdsClusterReadReplicaCount: "rds:cluster:ReadReplicaCount",
  DynamodbTableReadCapacityUnits: "dynamodb:table:ReadCapacityUnits",
  DynamodbTableWriteCapacityUnits: "dynamodb:table:WriteCapacityUnits",
  DynamodbIndexReadCapacityUnits: "dynamodb:index:ReadCapacityUnits",
  DynamodbIndexWriteCapacityUnits: "dynamodb:index:WriteCapacityUnits",
} as const;
export type ScalableDimension = (typeof ScalableDimension)[keyof typeof ScalableDimension] | (string & {});

export const scalableDimensionSchema: EnumSchema<ScalableDimension> =
  s.enumOf<ScalableDimension>(ScalableDimension);
