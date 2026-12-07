import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceReusePolicy = {
  /**
   * Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale
   * in.
   */
  reuseOnScaleIn?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceReusePolicySchema: Schema<InstanceReusePolicy> = s.object<InstanceReusePolicy>(
  {
    reuseOnScaleIn: s.optional(s.boolean()),
    _keysMap: {
      reuseOnScaleIn: "ReuseOnScaleIn",
    },
  },
  { additionalProperties: s.json() },
);
