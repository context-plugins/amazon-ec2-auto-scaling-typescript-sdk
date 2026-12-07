import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceInUseFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceInUseFaultSchema: Schema<ResourceInUseFault> = s.object<ResourceInUseFault>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
