import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLifecycleHooksRequest = {
  /** @default "DescribeLifecycleHooks" */
  action?: "DescribeLifecycleHooks";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The names of one or more lifecycle hooks. If you omit this property, all lifecycle hooks are
   * described.
   */
  lifecycleHookNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLifecycleHooksRequestSchema: Schema<ActionDescribeLifecycleHooksRequest> =
  s.object<ActionDescribeLifecycleHooksRequest>(
    {
      action: s.defaulted(s.literal("DescribeLifecycleHooks"), "DescribeLifecycleHooks"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      lifecycleHookNames: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        lifecycleHookNames: "LifecycleHookNames",
      },
    },
    { additionalProperties: s.json() },
  );
