import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSourceSchema, type ApplicationSource } from "./application-source.js";

export type DescribeScalingPlansRequest = {
  /**
   * The names of the scaling plans (up to 10). If you specify application sources, you cannot
   * specify scaling plan names.
   */
  scalingPlanNames?: string[];
  /**
   * The version number of the scaling plan. Currently, the only valid value is 1. If you specify a
   * scaling plan version, you must also specify a scaling plan name.
   */
  scalingPlanVersion?: number;
  /**
   * The sources for the applications (up to 10). If you specify scaling plan names, you cannot
   * specify application sources.
   */
  applicationSources?: ApplicationSource[];
  /**
   * The maximum number of scalable resources to return. This value can be between 1 and 50. The
   * default value is 50.
   */
  maxResults?: number;
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPlansRequestSchema: Schema<DescribeScalingPlansRequest> =
  s.object<DescribeScalingPlansRequest>(
    {
      scalingPlanNames: s.optional(s.array(s.string())),
      scalingPlanVersion: s.optional(s.int()),
      applicationSources: s.optional(s.array(s.lazy(() => applicationSourceSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scalingPlanNames: "ScalingPlanNames",
        scalingPlanVersion: "ScalingPlanVersion",
        applicationSources: "ApplicationSources",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
