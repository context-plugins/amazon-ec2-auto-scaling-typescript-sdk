import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPredictiveScalingForecastType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The name of the policy. */
  policyName: string;
  /**
   * The inclusive start time of the time range for the forecast data to get. At most, the date and
   * time can be one year before the current date and time.
   */
  startTime: Date;
  /**
   * The exclusive end time of the time range for the forecast data to get. The maximum time
   * duration between the start and end time is 30 days. Although this parameter can accept a date
   * and time that is more than two days in the future, the availability of forecast data has
   * limits. Amazon EC2 Auto Scaling only issues forecasts for periods of two days in advance.
   */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPredictiveScalingForecastTypeSchema: Schema<GetPredictiveScalingForecastType> =
  s.object<GetPredictiveScalingForecastType>(
    {
      autoScalingGroupName: s.string(),
      policyName: s.string(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        policyName: "PolicyName",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
