import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerState = {
  /** The name of the load balancer. */
  loadBalancerName?: string;
  /**
   * One of the following load balancer states: Adding - The Auto Scaling instances are being
   * registered with the load balancer. Added - All Auto Scaling instances are registered with the
   * load balancer. InService - At least one Auto Scaling instance passed an ELB health check. Note
   * that the load balancer enters this state immediately if you attach it in the
   * CreateAutoScalingGroup API call. Removing - The Auto Scaling instances are being deregistered
   * from the load balancer. If connection draining is enabled, Elastic Load Balancing waits for
   * in-flight requests to complete before deregistering the ins
   */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerStateSchema: Schema<LoadBalancerState> = s.object<LoadBalancerState>(
  {
    loadBalancerName: s.optional(s.string()),
    state: s.optional(s.string()),
    _keysMap: {
      loadBalancerName: "LoadBalancerName",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
