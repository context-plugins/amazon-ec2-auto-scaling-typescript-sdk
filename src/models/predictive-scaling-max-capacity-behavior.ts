import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the behavior that should be applied if the forecast capacity approaches or exceeds the
 * maximum capacity specified for the resource. The default value is
 * SetForecastCapacityToMaxCapacity. The following are possible values:
 * SetForecastCapacityToMaxCapacity - AWS Auto Scaling cannot scale resource capacity higher than
 * the maximum capacity. The maximum capacity is enforced as a hard limit.
 * SetMaxCapacityToForecastCapacity - AWS Auto Scaling may scale resource capacity higher than the
 * maximum capacity to equal but not exceed forecast capacity. SetMaxCapacityAboveForecastCapacity -
 * AWS Auto
 */
export const PredictiveScalingMaxCapacityBehavior = {
  SetForecastCapacityToMaxCapacity: "SetForecastCapacityToMaxCapacity",
  SetMaxCapacityToForecastCapacity: "SetMaxCapacityToForecastCapacity",
  SetMaxCapacityAboveForecastCapacity: "SetMaxCapacityAboveForecastCapacity",
} as const;
export type PredictiveScalingMaxCapacityBehavior =
  | (typeof PredictiveScalingMaxCapacityBehavior)[keyof typeof PredictiveScalingMaxCapacityBehavior]
  | (string & {});

export const predictiveScalingMaxCapacityBehaviorSchema: EnumSchema<PredictiveScalingMaxCapacityBehavior> =
  s.enumOf<PredictiveScalingMaxCapacityBehavior>(PredictiveScalingMaxCapacityBehavior);
