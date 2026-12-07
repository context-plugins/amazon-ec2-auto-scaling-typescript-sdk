import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import { lifecycleStateSchema, type LifecycleState } from "./lifecycle-state.js";

export type Instance = {
  /** The ID of the instance. */
  instanceId: string;
  /** The instance type of the EC2 instance. */
  instanceType?: string;
  /** The Availability Zone in which the instance is running. */
  availabilityZone: string;
  /** The Availability Zone ID where the instance was launched. */
  availabilityZoneId?: string;
  /**
   * A description of the current lifecycle state. The Quarantined state is not used. For more
   * information, see Amazon EC2 Auto Scaling instance lifecycle in the Amazon EC2 Auto Scaling User
   * Guide.
   */
  lifecycleState: LifecycleState;
  /**
   * The last reported health status of the instance. Healthy means that the instance is healthy and
   * should remain in service. Unhealthy means that the instance is unhealthy and that Amazon EC2
   * Auto Scaling should terminate and replace it.
   */
  healthStatus: string;
  /** The launch configuration associated with the instance. */
  launchConfigurationName?: string;
  launchTemplate?: LaunchTemplateSpecification;
  /**
   * The ID of the Amazon Machine Image (AMI) used for the instance's current root volume. This
   * value reflects the most recent AMI applied to the instance, including updates made through root
   * volume replacement operations. This field appears for: Instances with root volume replacements
   * through Instance Refresh Instances launched with AMI overrides This field won't appear for:
   * Existing instances launched from Launch Templates without overrides Existing instances that
   * didn’t have their root volume replaced through Instance Refresh
   */
  imageId?: string;
  /**
   * Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when
   * scaling in.
   */
  protectedFromScaleIn: boolean;
  /**
   * The number of capacity units contributed by the instance based on its instance type. Valid
   * Range: Minimum value of 1. Maximum value of 999.
   */
  weightedCapacity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    instanceId: s.string(),
    instanceType: s.optional(s.string()),
    availabilityZone: s.string(),
    availabilityZoneId: s.optional(s.string()),
    lifecycleState: lifecycleStateSchema,
    healthStatus: s.string(),
    launchConfigurationName: s.optional(s.string()),
    launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
    imageId: s.optional(s.string()),
    protectedFromScaleIn: s.boolean(),
    weightedCapacity: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      lifecycleState: "LifecycleState",
      healthStatus: "HealthStatus",
      launchConfigurationName: "LaunchConfigurationName",
      launchTemplate: "LaunchTemplate",
      imageId: "ImageId",
      protectedFromScaleIn: "ProtectedFromScaleIn",
      weightedCapacity: "WeightedCapacity",
    },
  },
  { additionalProperties: s.json() },
);
