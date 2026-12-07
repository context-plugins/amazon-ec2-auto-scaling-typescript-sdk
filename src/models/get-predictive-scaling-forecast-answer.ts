import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityForecastSchema, type CapacityForecast } from "./capacity-forecast.js";
import { loadForecastSchema, type LoadForecast } from "./load-forecast.js";

export type GetPredictiveScalingForecastAnswer = {
  /** The load forecast. */
  loadForecast: LoadForecast[];
  capacityForecast: CapacityForecast;
  /** The time the forecast was made. */
  updateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPredictiveScalingForecastAnswerSchema: Schema<GetPredictiveScalingForecastAnswer> =
  s.object<GetPredictiveScalingForecastAnswer>(
    {
      loadForecast: s.array(s.lazy(() => loadForecastSchema)),
      capacityForecast: capacityForecastSchema,
      updateTime: s.dateTime(),
      _keysMap: {
        loadForecast: "LoadForecast",
        capacityForecast: "CapacityForecast",
        updateTime: "UpdateTime",
      },
    },
    { additionalProperties: s.json() },
  );
