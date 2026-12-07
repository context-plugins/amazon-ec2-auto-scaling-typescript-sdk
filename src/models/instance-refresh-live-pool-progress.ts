import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceRefreshLivePoolProgress = {
  /**
   * The percentage of instances in the Auto Scaling group that have been replaced. For each
   * instance replacement, Amazon EC2 Auto Scaling tracks the instance's health status and warm-up
   * time. When the instance's health status changes to healthy and the specified warm-up time
   * passes, the instance is considered updated and is added to the percentage complete.
   */
  percentageComplete?: number;
  /** The number of instances remaining to update. */
  instancesToUpdate?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRefreshLivePoolProgressSchema: Schema<InstanceRefreshLivePoolProgress> =
  s.object<InstanceRefreshLivePoolProgress>(
    {
      percentageComplete: s.optional(s.int()),
      instancesToUpdate: s.optional(s.int()),
      _keysMap: {
        percentageComplete: "PercentageComplete",
        instancesToUpdate: "InstancesToUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
