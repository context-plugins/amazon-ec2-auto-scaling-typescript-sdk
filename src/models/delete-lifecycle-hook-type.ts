import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLifecycleHookType = {
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLifecycleHookTypeSchema: Schema<DeleteLifecycleHookType> =
  s.object<DeleteLifecycleHookType>(
    {
      lifecycleHookName: s.string(),
      autoScalingGroupName: s.string(),
      _keysMap: {
        lifecycleHookName: "LifecycleHookName",
        autoScalingGroupName: "AutoScalingGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
