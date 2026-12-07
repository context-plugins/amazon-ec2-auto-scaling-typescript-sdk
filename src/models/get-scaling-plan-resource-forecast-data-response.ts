import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datapointSchema, type Datapoint } from "./datapoint.js";

export type GetScalingPlanResourceForecastDataResponse = {
  /** The data points to return. */
  datapoints: Datapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScalingPlanResourceForecastDataResponseSchema: Schema<GetScalingPlanResourceForecastDataResponse> =
  s.object<GetScalingPlanResourceForecastDataResponse>(
    {
      datapoints: s.array(s.lazy(() => datapointSchema)),
      _keysMap: {
        datapoints: "Datapoints",
      },
    },
    { additionalProperties: s.json() },
  );
