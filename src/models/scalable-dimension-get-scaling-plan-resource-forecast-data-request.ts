import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scalable dimension for the resource. The only valid value is
 * autoscaling:autoScalingGroup:DesiredCapacity.
 */
export const ScalableDimensionGetScalingPlanResourceForecastDataRequest = {
  AutoscalingAutoScalingGroupDesiredCapacity: "autoscaling:autoScalingGroup:DesiredCapacity",
  EcsServiceDesiredCount: "ecs:service:DesiredCount",
  Ec2SpotFleetRequestTargetCapacity: "ec2:spot-fleet-request:TargetCapacity",
  RdsClusterReadReplicaCount: "rds:cluster:ReadReplicaCount",
  DynamodbTableReadCapacityUnits: "dynamodb:table:ReadCapacityUnits",
  DynamodbTableWriteCapacityUnits: "dynamodb:table:WriteCapacityUnits",
  DynamodbIndexReadCapacityUnits: "dynamodb:index:ReadCapacityUnits",
  DynamodbIndexWriteCapacityUnits: "dynamodb:index:WriteCapacityUnits",
} as const;
export type ScalableDimensionGetScalingPlanResourceForecastDataRequest =
  | (typeof ScalableDimensionGetScalingPlanResourceForecastDataRequest)[keyof typeof ScalableDimensionGetScalingPlanResourceForecastDataRequest]
  | (string & {});

export const scalableDimensionGetScalingPlanResourceForecastDataRequestSchema: EnumSchema<ScalableDimensionGetScalingPlanResourceForecastDataRequest> =
  s.enumOf<ScalableDimensionGetScalingPlanResourceForecastDataRequest>(
    ScalableDimensionGetScalingPlanResourceForecastDataRequest,
  );
