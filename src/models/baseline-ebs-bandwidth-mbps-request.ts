import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaselineEbsBandwidthMbpsRequest = {
  /** The minimum value in Mbps. */
  min?: number;
  /** The maximum value in Mbps. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselineEbsBandwidthMbpsRequestSchema: Schema<BaselineEbsBandwidthMbpsRequest> =
  s.object<BaselineEbsBandwidthMbpsRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
      _keysMap: {
        min: "Min",
        max: "Max",
      },
    },
    { additionalProperties: s.json() },
  );
