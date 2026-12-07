import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loadBalancerTargetGroupStateSchema,
  type LoadBalancerTargetGroupState,
} from "./load-balancer-target-group-state.js";

export type DescribeLoadBalancerTargetGroupsResponse = {
  /** Information about the target groups. */
  loadBalancerTargetGroups?: LoadBalancerTargetGroupState[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerTargetGroupsResponseSchema: Schema<DescribeLoadBalancerTargetGroupsResponse> =
  s.object<DescribeLoadBalancerTargetGroupsResponse>(
    {
      loadBalancerTargetGroups: s.optional(s.array(s.lazy(() => loadBalancerTargetGroupStateSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        loadBalancerTargetGroups: "LoadBalancerTargetGroups",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
