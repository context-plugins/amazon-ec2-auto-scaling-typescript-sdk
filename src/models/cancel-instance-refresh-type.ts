import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelInstanceRefreshType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * When cancelling an instance refresh, this indicates whether to wait for in-flight launches and
   * terminations to complete. The default is true. When set to false, Amazon EC2 Auto Scaling
   * cancels the instance refresh without waiting for any pending launches or terminations to
   * complete.
   */
  waitForTransitioningInstances?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelInstanceRefreshTypeSchema: Schema<CancelInstanceRefreshType> =
  s.object<CancelInstanceRefreshType>(
    {
      autoScalingGroupName: s.string(),
      waitForTransitioningInstances: s.optional(s.boolean()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        waitForTransitioningInstances: "WaitForTransitioningInstances",
      },
    },
    { additionalProperties: s.json() },
  );
