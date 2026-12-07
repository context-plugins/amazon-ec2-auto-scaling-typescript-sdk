import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchInstancesError = {
  /** The instance type that failed to launch. */
  instanceType?: string;
  /** The market type (On-Demand or Spot) that encountered the launch error. */
  marketType?: string;
  /** The subnet ID where the instance launch was attempted. */
  subnetId?: string;
  /** The Availability Zone where the instance launch was attempted. */
  availabilityZone?: string;
  /** The Availability Zone ID where the launch error occurred. */
  availabilityZoneId?: string;
  /**
   * The error code representing the type of error encountered (e.g., InsufficientInstanceCapacity).
   */
  errorCode?: string;
  /**
   * A descriptive message providing details about the error encountered during the launch attempt.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchInstancesErrorSchema: Schema<LaunchInstancesError> = s.object<LaunchInstancesError>(
  {
    instanceType: s.optional(s.string()),
    marketType: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      instanceType: "InstanceType",
      marketType: "MarketType",
      subnetId: "SubnetId",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
