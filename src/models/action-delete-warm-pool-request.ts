import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteWarmPoolRequest = {
  /** @default "DeleteWarmPool" */
  action?: "DeleteWarmPool";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Specifies that the warm pool is to be deleted along with all of its associated instances,
   * without waiting for all instances to be terminated. This parameter also deletes any outstanding
   * lifecycle actions associated with the warm pool instances.
   */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteWarmPoolRequestSchema: Schema<ActionDeleteWarmPoolRequest> =
  s.object<ActionDeleteWarmPoolRequest>(
    {
      action: s.defaulted(s.literal("DeleteWarmPool"), "DeleteWarmPool"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      forceDelete: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        forceDelete: "ForceDelete",
      },
    },
    { additionalProperties: s.json() },
  );
