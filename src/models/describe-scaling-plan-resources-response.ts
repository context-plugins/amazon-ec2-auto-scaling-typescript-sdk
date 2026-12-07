import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingPlanResourceSchema, type ScalingPlanResource } from "./scaling-plan-resource.js";

export type DescribeScalingPlanResourcesResponse = {
  /** Information about the scalable resources. */
  scalingPlanResources?: ScalingPlanResource[];
  /**
   * The token required to get the next set of results. This value is null if there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPlanResourcesResponseSchema: Schema<DescribeScalingPlanResourcesResponse> =
  s.object<DescribeScalingPlanResourcesResponse>(
    {
      scalingPlanResources: s.optional(s.array(s.lazy(() => scalingPlanResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scalingPlanResources: "ScalingPlanResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
