import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTerminationPolicyTypesRequest = {
  /** @default "DescribeTerminationPolicyTypes" */
  action?: "DescribeTerminationPolicyTypes";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTerminationPolicyTypesRequestSchema: Schema<ActionDescribeTerminationPolicyTypesRequest> =
  s.object<ActionDescribeTerminationPolicyTypesRequest>(
    {
      action: s.defaulted(s.literal("DescribeTerminationPolicyTypes"), "DescribeTerminationPolicyTypes"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
