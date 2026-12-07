import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityForecast = {
  /** The timestamps for the data points, in UTC format. */
  timestamps: Date[];
  /** The values of the data points. */
  values: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityForecastSchema: Schema<CapacityForecast> = s.object<CapacityForecast>(
  {
    timestamps: s.array(s.dateTime()),
    values: s.array(s.float64()),
    _keysMap: {
      timestamps: "Timestamps",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
