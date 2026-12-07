import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficSourceState = {
  /** This is replaced by Identifier. */
  trafficSource?: string;
  /**
   * Describes the current state of a traffic source. The state values are as follows: Adding - The
   * Auto Scaling instances are being registered with the load balancer or target group. Added - All
   * Auto Scaling instances are registered with the load balancer or target group. InService - For
   * an Elastic Load Balancing load balancer or target group, at least one Auto Scaling instance
   * passed an ELB health check. For VPC Lattice, at least one Auto Scaling instance passed an
   * VPC_LATTICE health check. Removing - The Auto Scaling instances are being deregistered from the
   * load balancer or target group. If con
   */
  state?: string;
  /** The unique identifier of the traffic source. */
  identifier?: string;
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

export const trafficSourceStateSchema: Schema<TrafficSourceState> = s.object<TrafficSourceState>(
  {
    trafficSource: s.optional(s.string()),
    state: s.optional(s.string()),
    identifier: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      trafficSource: "TrafficSource",
      state: "State",
      identifier: "Identifier",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
