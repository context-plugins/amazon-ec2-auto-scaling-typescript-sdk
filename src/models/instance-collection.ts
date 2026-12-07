import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceCollection = {
  /** The instance type of the launched instances. */
  instanceType?: string;
  /** The market type for the instances (On-Demand or Spot). */
  marketType?: string;
  /** The ID of the subnet where the instances were launched. */
  subnetId?: string;
  /** The Availability Zone where the instances were launched. */
  availabilityZone?: string;
  /** The Availability Zone ID where the instances in this collection were launched. */
  availabilityZoneId?: string;
  /** A list of instance IDs for the successfully launched instances. */
  instanceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCollectionSchema: Schema<InstanceCollection> = s.object<InstanceCollection>(
  {
    instanceType: s.optional(s.string()),
    marketType: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    instanceIds: s.optional(s.array(s.string())),
    _keysMap: {
      instanceType: "InstanceType",
      marketType: "MarketType",
      subnetId: "SubnetId",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      instanceIds: "InstanceIds",
    },
  },
  { additionalProperties: s.json() },
);
