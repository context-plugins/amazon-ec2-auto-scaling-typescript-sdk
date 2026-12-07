import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerStateSchema, type LoadBalancerState } from "./load-balancer-state.js";

export type DescribeLoadBalancersResponse = {
  /** The load balancers. */
  loadBalancers?: LoadBalancerState[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancersResponseSchema: Schema<DescribeLoadBalancersResponse> =
  s.object<DescribeLoadBalancersResponse>(
    {
      loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerStateSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        loadBalancers: "LoadBalancers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
