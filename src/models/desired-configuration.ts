import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import { mixedInstancesPolicySchema, type MixedInstancesPolicy } from "./mixed-instances-policy.js";

export type DesiredConfiguration = {
  launchTemplate?: LaunchTemplateSpecification;
  mixedInstancesPolicy?: MixedInstancesPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const desiredConfigurationSchema: Schema<DesiredConfiguration> = s.object<DesiredConfiguration>(
  {
    launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
    mixedInstancesPolicy: s.optional(s.lazy(() => mixedInstancesPolicySchema)),
    _keysMap: {
      launchTemplate: "LaunchTemplate",
      mixedInstancesPolicy: "MixedInstancesPolicy",
    },
  },
  { additionalProperties: s.json() },
);
