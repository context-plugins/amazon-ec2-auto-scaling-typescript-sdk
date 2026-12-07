import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScalingPlanRequest = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /** The version number of the scaling plan. Currently, the only valid value is 1. */
  scalingPlanVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScalingPlanRequestSchema: Schema<DeleteScalingPlanRequest> =
  s.object<DeleteScalingPlanRequest>(
    {
      scalingPlanName: s.string(),
      scalingPlanVersion: s.int(),
      _keysMap: {
        scalingPlanName: "ScalingPlanName",
        scalingPlanVersion: "ScalingPlanVersion",
      },
    },
    { additionalProperties: s.json() },
  );
