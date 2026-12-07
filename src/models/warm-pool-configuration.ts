import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceReusePolicySchema, type InstanceReusePolicy } from "./instance-reuse-policy.js";
import { poolStateSchema, type PoolState } from "./pool-state.js";
import { statusSchema, type Status } from "./status.js";

export type WarmPoolConfiguration = {
  /**
   * The maximum number of instances that are allowed to be in the warm pool or in any state except
   * Terminated for the Auto Scaling group.
   */
  maxGroupPreparedCapacity?: number;
  /** The minimum number of instances to maintain in the warm pool. */
  minSize?: number;
  /** The instance state to transition to after the lifecycle actions are complete. */
  poolState?: PoolState;
  /** The status of a warm pool that is marked for deletion. */
  status?: Status;
  instanceReusePolicy?: InstanceReusePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmPoolConfigurationSchema: Schema<WarmPoolConfiguration> = s.object<WarmPoolConfiguration>(
  {
    maxGroupPreparedCapacity: s.optional(s.int()),
    minSize: s.optional(s.int()),
    poolState: s.optional(s.lazy(() => poolStateSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    instanceReusePolicy: s.optional(s.lazy(() => instanceReusePolicySchema)),
    _keysMap: {
      maxGroupPreparedCapacity: "MaxGroupPreparedCapacity",
      minSize: "MinSize",
      poolState: "PoolState",
      status: "Status",
      instanceReusePolicy: "InstanceReusePolicy",
    },
  },
  { additionalProperties: s.json() },
);
