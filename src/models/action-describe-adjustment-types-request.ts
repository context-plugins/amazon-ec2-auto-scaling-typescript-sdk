import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeAdjustmentTypesRequest = {
  /** @default "DescribeAdjustmentTypes" */
  action?: "DescribeAdjustmentTypes";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAdjustmentTypesRequestSchema: Schema<ActionDescribeAdjustmentTypesRequest> =
  s.object<ActionDescribeAdjustmentTypesRequest>(
    {
      action: s.defaulted(s.literal("DescribeAdjustmentTypes"), "DescribeAdjustmentTypes"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
