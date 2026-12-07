import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachLoadBalancerTargetGroupsType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The Amazon Resource Names (ARN) of the target groups. You can specify up to 10 target groups.
   */
  targetGroupArNs: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachLoadBalancerTargetGroupsTypeSchema: Schema<DetachLoadBalancerTargetGroupsType> =
  s.object<DetachLoadBalancerTargetGroupsType>(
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
