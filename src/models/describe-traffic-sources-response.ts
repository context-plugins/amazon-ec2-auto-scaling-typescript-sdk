import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSourceStateSchema, type TrafficSourceState } from "./traffic-source-state.js";

export type DescribeTrafficSourcesResponse = {
  /** Information about the traffic sources. */
  trafficSources?: TrafficSourceState[];
  /**
   * This string indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficSourcesResponseSchema: Schema<DescribeTrafficSourcesResponse> =
  s.object<DescribeTrafficSourcesResponse>(
    {
      trafficSources: s.optional(s.array(s.lazy(() => trafficSourceStateSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trafficSources: "TrafficSources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
