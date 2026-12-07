import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachLoadBalancerTargetGroupsType = {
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

export const attachLoadBalancerTargetGroupsTypeSchema: Schema<AttachLoadBalancerTargetGroupsType> =
  s.object<AttachLoadBalancerTargetGroupsType>(
    {
      autoScalingGroupName: s.string(),
      targetGroupArNs: s.array(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        targetGroupArNs: "TargetGroupARNs",
      },
    },
    { additionalProperties: s.json() },
  );
