import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelInstanceRefreshRequest = {
  /** @default "CancelInstanceRefresh" */
  action?: "CancelInstanceRefresh";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionCancelInstanceRefreshRequestSchema: Schema<ActionCancelInstanceRefreshRequest> =
  s.object<ActionCancelInstanceRefreshRequest>(
    {
      action: s.defaulted(s.literal("CancelInstanceRefresh"), "CancelInstanceRefresh"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      waitForTransitioningInstances: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        waitForTransitioningInstances: "WaitForTransitioningInstances",
      },
    },
    { additionalProperties: s.json() },
  );
