import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLifecycleHooksType = {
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

export const describeLifecycleHooksTypeSchema: Schema<DescribeLifecycleHooksType> =
  s.object<DescribeLifecycleHooksType>(
    {
      autoScalingGroupName: s.string(),
      lifecycleHookNames: s.optional(s.array(s.string())),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        lifecycleHookNames: "LifecycleHookNames",
      },
    },
    { additionalProperties: s.json() },
  );
