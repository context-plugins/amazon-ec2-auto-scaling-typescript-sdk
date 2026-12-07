import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdjustmentType = {
  /**
   * The policy adjustment type. The valid values are ChangeInCapacity, ExactCapacity, and
   * PercentChangeInCapacity.
   */
  adjustmentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adjustmentTypeSchema: Schema<AdjustmentType> = s.object<AdjustmentType>(
  {
    adjustmentType: s.optional(s.string()),
    _keysMap: {
      adjustmentType: "AdjustmentType",
    },
  },
  { additionalProperties: s.json() },
);
