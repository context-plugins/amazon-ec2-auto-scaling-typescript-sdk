import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateScalingPlanResponse = {
  /**
   * The version number of the scaling plan. This value is always 1. Currently, you cannot have
   * multiple scaling plan versions.
   */
  scalingPlanVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScalingPlanResponseSchema: Schema<CreateScalingPlanResponse> =
  s.object<CreateScalingPlanResponse>(
    {
      scalingPlanVersion: s.int(),
      _keysMap: {
        scalingPlanVersion: "ScalingPlanVersion",
      },
    },
    { additionalProperties: s.json() },
  );
