import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The namespace of the AWS service. */
export const ServiceNamespace = {
  Autoscaling: "autoscaling",
  Ecs: "ecs",
  Ec2: "ec2",
  Rds: "rds",
  Dynamodb: "dynamodb",
} as const;
export type ServiceNamespace = (typeof ServiceNamespace)[keyof typeof ServiceNamespace] | (string & {});

export const serviceNamespaceSchema: EnumSchema<ServiceNamespace> =
  s.enumOf<ServiceNamespace>(ServiceNamespace);
