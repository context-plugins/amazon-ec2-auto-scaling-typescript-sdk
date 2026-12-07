import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryStrategySchema, type RetryStrategy } from "./retry-strategy.js";

export type ActionLaunchInstancesRequest = {
  /** @default "LaunchInstances" */
  action?: "LaunchInstances";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group to launch instances into. */
  autoScalingGroupName: string;
  /**
   * The number of instances to launch. Although this value can exceed 100 for instance weights, the
   * actual instance count is limited to 100 instances per launch.
   */
  requestedCapacity: number;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken: string;
  /**
   * The Availability Zones for the instance launch. Must match or be included in the Auto Scaling
   * group's Availability Zone configuration. Either AvailabilityZones or SubnetIds must be
   * specified for groups with multiple Availability Zone configurations.
   */
  availabilityZones?: string[];
  /**
   * A list of Availability Zone IDs where instances should be launched. Must match or be included
   * in the group's AZ configuration. You cannot specify both AvailabilityZones and
   * AvailabilityZoneIds. Required for multi-AZ groups, optional for single-AZ groups.
   */
  availabilityZoneIds?: string[];
  /**
   * The subnet IDs for the instance launch. Either AvailabilityZones or SubnetIds must be
   * specified. If both are specified, the subnets must reside in the specified Availability Zones.
   */
  subnetIds?: string[];
  /**
   * Specifies whether to retry asynchronously if the synchronous launch fails. Valid values are
   * NONE (default, no async retry) and RETRY_WITH_GROUP_CONFIGURATION (increase desired capacity
   * and retry with group configuration).
   */
  retryStrategy?: RetryStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionLaunchInstancesRequestSchema: Schema<ActionLaunchInstancesRequest> =
  s.object<ActionLaunchInstancesRequest>(
    {
      action: s.defaulted(s.literal("LaunchInstances"), "LaunchInstances"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      requestedCapacity: s.int(),
      clientToken: s.string(),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      subnetIds: s.optional(s.array(s.string())),
      retryStrategy: s.optional(s.lazy(() => retryStrategySchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        requestedCapacity: "RequestedCapacity",
        clientToken: "ClientToken",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
        subnetIds: "SubnetIds",
        retryStrategy: "RetryStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
