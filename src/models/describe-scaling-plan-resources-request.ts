import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeScalingPlanResourcesRequest = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /** The version number of the scaling plan. Currently, the only valid value is 1. */
  scalingPlanVersion: number;
  /**
   * The maximum number of scalable resources to return. The value must be between 1 and 50. The
   * default value is 50.
   */
  maxResults?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPlanResourcesRequestSchema: Schema<DescribeScalingPlanResourcesRequest> =
  s.object<DescribeScalingPlanResourcesRequest>(
    {
      scalingPlanName: s.string(),
      scalingPlanVersion: s.int(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scalingPlanName: "ScalingPlanName",
        scalingPlanVersion: "ScalingPlanVersion",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
