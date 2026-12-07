import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAttachLoadBalancersRequest = {
  /** @default "AttachLoadBalancers" */
  action?: "AttachLoadBalancers";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The names of the load balancers. You can specify up to 10 load balancers. */
  loadBalancerNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachLoadBalancersRequestSchema: Schema<ActionAttachLoadBalancersRequest> =
  s.object<ActionAttachLoadBalancersRequest>(
    {
      action: s.defaulted(s.literal("AttachLoadBalancers"), "AttachLoadBalancers"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      loadBalancerNames: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        loadBalancerNames: "LoadBalancerNames",
      },
    },
    { additionalProperties: s.json() },
  );
