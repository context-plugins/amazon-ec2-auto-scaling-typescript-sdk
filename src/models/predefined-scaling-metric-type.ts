import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric type. The ALBRequestCountPerTarget metric type applies only to Auto Scaling groups,
 * Spot Fleet requests, and ECS services.
 */
export const PredefinedScalingMetricType = {
  AsgAverageCpuUtilization: "ASGAverageCPUUtilization",
  AsgAverageNetworkIn: "ASGAverageNetworkIn",
  AsgAverageNetworkOut: "ASGAverageNetworkOut",
  DynamoDbReadCapacityUtilization: "DynamoDBReadCapacityUtilization",
  DynamoDbWriteCapacityUtilization: "DynamoDBWriteCapacityUtilization",
  EcsServiceAverageCpuUtilization: "ECSServiceAverageCPUUtilization",
  EcsServiceAverageMemoryUtilization: "ECSServiceAverageMemoryUtilization",
  AlbRequestCountPerTarget: "ALBRequestCountPerTarget",
  RdsReaderAverageCpuUtilization: "RDSReaderAverageCPUUtilization",
  RdsReaderAverageDatabaseConnections: "RDSReaderAverageDatabaseConnections",
  Ec2SpotFleetRequestAverageCpuUtilization: "EC2SpotFleetRequestAverageCPUUtilization",
  Ec2SpotFleetRequestAverageNetworkIn: "EC2SpotFleetRequestAverageNetworkIn",
  Ec2SpotFleetRequestAverageNetworkOut: "EC2SpotFleetRequestAverageNetworkOut",
} as const;
export type PredefinedScalingMetricType =
  | (typeof PredefinedScalingMetricType)[keyof typeof PredefinedScalingMetricType]
  | (string & {});

export const predefinedScalingMetricTypeSchema: EnumSchema<PredefinedScalingMetricType> =
  s.enumOf<PredefinedScalingMetricType>(PredefinedScalingMetricType);
