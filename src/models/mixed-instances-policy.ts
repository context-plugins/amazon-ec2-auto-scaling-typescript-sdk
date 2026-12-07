import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instancesDistributionSchema, type InstancesDistribution } from "./instances-distribution.js";
import { launchTemplateSchema, type LaunchTemplate } from "./launch-template.js";

export type MixedInstancesPolicy = {
  launchTemplate?: LaunchTemplate;
  instancesDistribution?: InstancesDistribution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mixedInstancesPolicySchema: Schema<MixedInstancesPolicy> = s.object<MixedInstancesPolicy>(
  {
    launchTemplate: s.optional(s.lazy(() => launchTemplateSchema)),
    instancesDistribution: s.optional(s.lazy(() => instancesDistributionSchema)),
    _keysMap: {
      launchTemplate: "LaunchTemplate",
      instancesDistribution: "InstancesDistribution",
    },
  },
  { additionalProperties: s.json() },
);
