import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingPlanSchema, type ScalingPlan } from "./scaling-plan.js";

export type DescribeScalingPlansResponse = {
  /** Information about the scaling plans. */
  scalingPlans?: ScalingPlan[];
  /**
   * The token required to get the next set of results. This value is null if there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPlansResponseSchema: Schema<DescribeScalingPlansResponse> =
  s.object<DescribeScalingPlansResponse>(
    {
      scalingPlans: s.optional(s.array(s.lazy(() => scalingPlanSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scalingPlans: "ScalingPlans",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
