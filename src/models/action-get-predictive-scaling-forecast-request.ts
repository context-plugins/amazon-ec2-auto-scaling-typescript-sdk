import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetPredictiveScalingForecastRequest = {
  /** @default "GetPredictiveScalingForecast" */
  action?: "GetPredictiveScalingForecast";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionGetPredictiveScalingForecastRequestSchema: Schema<ActionGetPredictiveScalingForecastRequest> =
  s.object<ActionGetPredictiveScalingForecastRequest>(
    {
      action: s.defaulted(s.literal("GetPredictiveScalingForecast"), "GetPredictiveScalingForecast"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      policyName: s.string(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        policyName: "PolicyName",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
