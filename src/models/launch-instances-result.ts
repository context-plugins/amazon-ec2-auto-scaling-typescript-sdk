import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceCollectionSchema, type InstanceCollection } from "./instance-collection.js";
import { launchInstancesErrorSchema, type LaunchInstancesError } from "./launch-instances-error.js";

export type LaunchInstancesResult = {
  /** The name of the Auto Scaling group where the instances were launched. */
  autoScalingGroupName?: string;
  /** The idempotency token used for the request, either customer-specified or auto-generated. */
  clientToken?: string;
  /**
   * A list of successfully launched instances including details such as instance type, Availability
   * Zone, subnet, lifecycle state, and instance IDs.
   */
  instances?: InstanceCollection[];
  /**
   * A list of errors encountered during the launch attempt including details about failed instance
   * launches with their corresponding error codes and messages.
   */
  errors?: LaunchInstancesError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchInstancesResultSchema: Schema<LaunchInstancesResult> = s.object<LaunchInstancesResult>(
  {
    autoScalingGroupName: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    instances: s.optional(s.array(s.lazy(() => instanceCollectionSchema))),
    errors: s.optional(s.array(s.lazy(() => launchInstancesErrorSchema))),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      clientToken: "ClientToken",
      instances: "Instances",
      errors: "Errors",
    },
  },
  { additionalProperties: s.json() },
);
