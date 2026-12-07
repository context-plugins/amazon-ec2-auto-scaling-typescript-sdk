import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of forecast data to get. LoadForecast: The load metric forecast. CapacityForecast: The
 * capacity forecast. ScheduledActionMinCapacity: The minimum capacity for each scheduled scaling
 * action. This data is calculated as the larger of two values: the capacity forecast or the minimum
 * capacity in the scaling instruction. ScheduledActionMaxCapacity: The maximum capacity for each
 * scheduled scaling action. The calculation used is determined by the predictive scaling maximum
 * capacity behavior setting in the scaling instruction.
 */
export const ForecastDataType = {
  CapacityForecast: "CapacityForecast",
  LoadForecast: "LoadForecast",
  ScheduledActionMinCapacity: "ScheduledActionMinCapacity",
  ScheduledActionMaxCapacity: "ScheduledActionMaxCapacity",
} as const;
export type ForecastDataType = (typeof ForecastDataType)[keyof typeof ForecastDataType] | (string & {});

export const forecastDataTypeSchema: EnumSchema<ForecastDataType> =
  s.enumOf<ForecastDataType>(ForecastDataType);
