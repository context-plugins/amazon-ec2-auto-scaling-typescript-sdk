import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceReusePolicySchema, type InstanceReusePolicy } from "./instance-reuse-policy.js";
import { poolStateVariantWqrdssSchema, type PoolStateVariantWqrdss } from "./pool-state-variant-wqrdss.js";

export type ActionPutWarmPoolRequest = {
  /** @default "PutWarmPool" */
  action?: "PutWarmPool";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Specifies the maximum number of instances that are allowed to be in the warm pool or in any
   * state except Terminated for the Auto Scaling group. This is an optional property. Specify it
   * only if you do not want the warm pool size to be determined by the difference between the
   * group's maximum capacity and its desired capacity. If a value for MaxGroupPreparedCapacity is
   * not specified, Amazon EC2 Auto Scaling launches and maintains the difference between the
   * group's maximum capacity and its desired capacity. If you specify a value for
   * MaxGroupPreparedCapacity, Amazon EC2 Auto Scaling uses the diffe
   */
  maxGroupPreparedCapacity?: number;
  /**
   * Specifies the minimum number of instances to maintain in the warm pool. This helps you to
   * ensure that there is always a certain number of warmed instances available to handle traffic
   * spikes. Defaults to 0 if not specified.
   */
  minSize?: number;
  /**
   * Sets the instance state to transition to after the lifecycle actions are complete. Default is
   * Stopped.
   */
  poolState?: PoolStateVariantWqrdss;
  instanceReusePolicy?: InstanceReusePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutWarmPoolRequestSchema: Schema<ActionPutWarmPoolRequest> =
  s.object<ActionPutWarmPoolRequest>(
    {
      action: s.defaulted(s.literal("PutWarmPool"), "PutWarmPool"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      maxGroupPreparedCapacity: s.optional(s.int()),
      minSize: s.optional(s.int()),
      poolState: s.optional(s.lazy(() => poolStateVariantWqrdssSchema)),
      instanceReusePolicy: s.optional(s.lazy(() => instanceReusePolicySchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        maxGroupPreparedCapacity: "MaxGroupPreparedCapacity",
        minSize: "MinSize",
        poolState: "PoolState",
        instanceReusePolicy: "InstanceReusePolicy",
      },
    },
    { additionalProperties: s.json() },
  );
