import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLifecycleHookTypesRequest = {
  /** @default "DescribeLifecycleHookTypes" */
  action?: "DescribeLifecycleHookTypes";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLifecycleHookTypesRequestSchema: Schema<ActionDescribeLifecycleHookTypesRequest> =
  s.object<ActionDescribeLifecycleHookTypesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLifecycleHookTypes"), "DescribeLifecycleHookTypes"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
