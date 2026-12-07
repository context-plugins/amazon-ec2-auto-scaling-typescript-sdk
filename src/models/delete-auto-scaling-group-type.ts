import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAutoScalingGroupType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Specifies that the group is to be deleted along with all instances associated with the group,
   * without waiting for all instances to be terminated. This action also deletes any outstanding
   * lifecycle actions associated with the group.
   */
  forceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAutoScalingGroupTypeSchema: Schema<DeleteAutoScalingGroupType> =
  s.object<DeleteAutoScalingGroupType>(
    {
      autoScalingGroupName: s.string(),
      forceDelete: s.optional(s.boolean()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        forceDelete: "ForceDelete",
      },
    },
    { additionalProperties: s.json() },
  );
