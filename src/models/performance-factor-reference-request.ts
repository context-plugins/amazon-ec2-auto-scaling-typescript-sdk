import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PerformanceFactorReferenceRequest = {
  /**
   * The instance family to use as a baseline reference. Make sure that you specify the correct
   * value for the instance family. The instance family is everything before the period (.) in the
   * instance type name. For example, in the instance c6i.large, the instance family is c6i, not c6.
   * For more information, see Amazon EC2 instance type naming conventions in Amazon EC2 Instance
   * Types. The following instance types are not supported for performance protection. c1 g3| g3s
   * hpc7g m1| m2 mac1 | mac2 | mac2-m1ultra | mac2-m2 | mac2-m2pro p3dn | p4d | p5 t1 u-12tb1 |
   * u-18tb1 | u-24tb1 | u-3tb1 | u-6tb1 | u-9
   */
  instanceFamily?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const performanceFactorReferenceRequestSchema: Schema<PerformanceFactorReferenceRequest> =
  s.object<PerformanceFactorReferenceRequest>(
    {
      instanceFamily: s.optional(s.string()),
      _keysMap: {
        instanceFamily: "InstanceFamily",
      },
    },
    { additionalProperties: s.json() },
  );
