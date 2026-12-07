import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchTemplateOverridesSchema, type LaunchTemplateOverrides } from "./launch-template-overrides.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";

export type LaunchTemplate = {
  launchTemplateSpecification?: LaunchTemplateSpecification;
  /** Any properties that you specify override the same properties in the launch template. */
  overrides?: LaunchTemplateOverrides[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSchema: Schema<LaunchTemplate> = s.object<LaunchTemplate>(
  {
    launchTemplateSpecification: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
    overrides: s.optional(s.array(s.lazy(() => launchTemplateOverridesSchema))),
    _keysMap: {
      launchTemplateSpecification: "LaunchTemplateSpecification",
      overrides: "Overrides",
    },
  },
  { additionalProperties: s.json() },
);
