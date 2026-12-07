import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTrafficSourcesRequest = {
  /** @default "DescribeTrafficSources" */
  action?: "DescribeTrafficSources";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The traffic source type that you want to describe. The following lists the valid values: elb if
   * the traffic source is a Classic Load Balancer. elbv2 if the traffic source is a Application
   * Load Balancer, Gateway Load Balancer, or Network Load Balancer. vpc-lattice if the traffic
   * source is VPC Lattice.
   */
  trafficSourceType?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** The maximum number of items to return with this call. The maximum value is 50. */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTrafficSourcesRequestSchema: Schema<ActionDescribeTrafficSourcesRequest> =
  s.object<ActionDescribeTrafficSourcesRequest>(
    {
      action: s.defaulted(s.literal("DescribeTrafficSources"), "DescribeTrafficSources"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      trafficSourceType: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        trafficSourceType: "TrafficSourceType",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
