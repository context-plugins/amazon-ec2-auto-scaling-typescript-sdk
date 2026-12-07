import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The namespace of the AWS service. The only valid value is autoscaling. */
export const ServiceNamespaceGetScalingPlanResourceForecastDataRequest = {
  Autoscaling: "autoscaling",
  Ecs: "ecs",
  Ec2: "ec2",
  Rds: "rds",
  Dynamodb: "dynamodb",
} as const;
export type ServiceNamespaceGetScalingPlanResourceForecastDataRequest =
  | (typeof ServiceNamespaceGetScalingPlanResourceForecastDataRequest)[keyof typeof ServiceNamespaceGetScalingPlanResourceForecastDataRequest]
  | (string & {});

export const serviceNamespaceGetScalingPlanResourceForecastDataRequestSchema: EnumSchema<ServiceNamespaceGetScalingPlanResourceForecastDataRequest> =
  s.enumOf<ServiceNamespaceGetScalingPlanResourceForecastDataRequest>(
    ServiceNamespaceGetScalingPlanResourceForecastDataRequest,
  );
