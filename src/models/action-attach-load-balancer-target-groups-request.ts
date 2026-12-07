import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAttachLoadBalancerTargetGroupsRequest = {
  /** @default "AttachLoadBalancerTargetGroups" */
  action?: "AttachLoadBalancerTargetGroups";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The Amazon Resource Names (ARNs) of the target groups. You can specify up to 10 target groups.
   * To get the ARN of a target group, use the Elastic Load Balancing DescribeTargetGroups API
   * operation.
   */
  targetGroupArNs: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachLoadBalancerTargetGroupsRequestSchema: Schema<ActionAttachLoadBalancerTargetGroupsRequest> =
  s.object<ActionAttachLoadBalancerTargetGroupsRequest>(
    {
      action: s.defaulted(s.literal("AttachLoadBalancerTargetGroups"), "AttachLoadBalancerTargetGroups"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      targetGroupArNs: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        targetGroupArNs: "TargetGroupARNs",
      },
    },
    { additionalProperties: s.json() },
  );
