import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerTargetGroupState = {
  /** The Amazon Resource Name (ARN) of the target group. */
  loadBalancerTargetGroupArn?: string;
  /**
   * The state of the target group. Adding - The Auto Scaling instances are being registered with
   * the target group. Added - All Auto Scaling instances are registered with the target group.
   * InService - At least one Auto Scaling instance passed an ELB health check. Note that the target
   * group enters this state immediately if you attach it in the CreateAutoScalingGroup API call.
   * Removing - The Auto Scaling instances are being deregistered from the target group. If
   * connection draining is enabled, Elastic Load Balancing waits for in-flight requests to complete
   * before deregistering the instances. Removed
   */
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTargetGroupStateSchema: Schema<LoadBalancerTargetGroupState> =
  s.object<LoadBalancerTargetGroupState>(
    {
      loadBalancerTargetGroupArn: s.optional(s.string()),
      state: s.optional(s.string()),
      _keysMap: {
        loadBalancerTargetGroupArn: "LoadBalancerTargetGroupARN",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
