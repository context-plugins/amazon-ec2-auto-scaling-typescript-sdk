import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficSourceIdentifier = {
  /**
   * Identifies the traffic source. For Application Load Balancers, Gateway Load Balancers, Network
   * Load Balancers, and VPC Lattice, this will be the Amazon Resource Name (ARN) for a target group
   * in this account and Region. For Classic Load Balancers, this will be the name of the Classic
   * Load Balancer in this account and Region. For example: Application Load Balancer ARN:
   * arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/1234567890123456
   * Classic Load Balancer name: my-classic-load-balancer VPC Lattice ARN:
   * arn:aws:vpc-lattice:us-west-2:123456789012:targetgroup/tg-1234567890
   */
  identifier: string;
  /**
   * Provides additional context for the value of Identifier. The following lists the valid values:
   * elb if Identifier is the name of a Classic Load Balancer. elbv2 if Identifier is the ARN of an
   * Application Load Balancer, Gateway Load Balancer, or Network Load Balancer target group.
   * vpc-lattice if Identifier is the ARN of a VPC Lattice target group. Required if the identifier
   * is the name of a Classic Load Balancer.
   */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficSourceIdentifierSchema: Schema<TrafficSourceIdentifier> =
  s.object<TrafficSourceIdentifier>(
    {
      identifier: s.string(),
      type: s.optional(s.string()),
      _keysMap: {
        identifier: "Identifier",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
