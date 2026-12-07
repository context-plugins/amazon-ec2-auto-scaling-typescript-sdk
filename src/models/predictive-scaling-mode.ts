import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The predictive scaling mode. The default value is ForecastAndScale. Otherwise, AWS Auto Scaling
 * forecasts capacity but does not create any scheduled scaling actions based on the capacity
 * forecast.
 */
export const PredictiveScalingMode = {
  ForecastAndScale: "ForecastAndScale",
  ForecastOnly: "ForecastOnly",
} as const;
export type PredictiveScalingMode =
  | (typeof PredictiveScalingMode)[keyof typeof PredictiveScalingMode]
  | (string & {});

export const predictiveScalingModeSchema: EnumSchema<PredictiveScalingMode> =
  s.enumOf<PredictiveScalingMode>(PredictiveScalingMode);
