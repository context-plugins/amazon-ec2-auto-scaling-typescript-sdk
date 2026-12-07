import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adjustmentTypeSchema, type AdjustmentType } from "./adjustment-type.js";

export type DescribeAdjustmentTypesAnswer = {
  /** The policy adjustment types. */
  adjustmentTypes?: AdjustmentType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAdjustmentTypesAnswerSchema: Schema<DescribeAdjustmentTypesAnswer> =
  s.object<DescribeAdjustmentTypesAnswer>(
    {
      adjustmentTypes: s.optional(s.array(s.lazy(() => adjustmentTypeSchema))),
      _keysMap: {
        adjustmentTypes: "AdjustmentTypes",
      },
    },
    { additionalProperties: s.json() },
  );
