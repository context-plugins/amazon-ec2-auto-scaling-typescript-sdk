import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceMaintenancePolicy = {
  /**
   * Specifies the lower threshold as a percentage of the desired capacity of the Auto Scaling
   * group. It represents the minimum percentage of the group to keep in service, healthy, and ready
   * to use to support your workload when replacing instances. Value range is 0 to 100. To clear a
   * previously set value, specify a value of -1.
   */
  minHealthyPercentage?: number;
  /**
   * Specifies the upper threshold as a percentage of the desired capacity of the Auto Scaling
   * group. It represents the maximum percentage of the group that can be in service and healthy, or
   * pending, to support your workload when replacing instances. Value range is 100 to 200. To clear
   * a previously set value, specify a value of -1. Both MinHealthyPercentage and
   * MaxHealthyPercentage must be specified, and the difference between them cannot be greater than
   * 100. A large range increases the number of instances that can be replaced at the same time.
   */
  maxHealthyPercentage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMaintenancePolicySchema: Schema<InstanceMaintenancePolicy> =
  s.object<InstanceMaintenancePolicy>(
    {
      minHealthyPercentage: s.optional(s.int()),
      maxHealthyPercentage: s.optional(s.int()),
      _keysMap: {
        minHealthyPercentage: "MinHealthyPercentage",
        maxHealthyPercentage: "MaxHealthyPercentage",
      },
    },
    { additionalProperties: s.json() },
  );
