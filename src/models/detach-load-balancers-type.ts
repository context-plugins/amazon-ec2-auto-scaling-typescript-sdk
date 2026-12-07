import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachLoadBalancersType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The names of the load balancers. You can specify up to 10 load balancers. */
  loadBalancerNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachLoadBalancersTypeSchema: Schema<DetachLoadBalancersType> =
  s.object<DetachLoadBalancersType>(
    {
      autoScalingGroupName: s.string(),
      loadBalancerNames: s.array(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        loadBalancerNames: "LoadBalancerNames",
      },
    },
    { additionalProperties: s.json() },
  );
