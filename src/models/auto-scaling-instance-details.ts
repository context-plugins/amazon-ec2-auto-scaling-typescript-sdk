import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";

export type AutoScalingInstanceDetails = {
  /** The ID of the instance. */
  instanceId: string;
  /** The instance type of the EC2 instance. */
  instanceType?: string;
  /** The name of the Auto Scaling group for the instance. */
  autoScalingGroupName: string;
  /** The Availability Zone for the instance. */
  availabilityZone: string;
  /** The Availability Zone ID where the instance is located. */
  availabilityZoneId?: string;
  /**
   * The lifecycle state for the instance. The Quarantined state is not used. For more information,
   * see Amazon EC2 Auto Scaling instance lifecycle in the Amazon EC2 Auto Scaling User Guide. Valid
   * values: Pending | Pending:Wait | Pending:Proceed | Quarantined | InService | Terminating |
   * Terminating:Wait | Terminating:Proceed | Terminating:Retained | Terminated | Detaching |
   * Detached | EnteringStandby | Standby | ReplacingRootVolume | ReplacingRootVolume:Wait |
   * ReplacingRootVolume:Proceed | RootVolumeReplaced | Warmed:Pending | Warmed:Pending:Wait |
   * Warmed:Pending:Proceed | Warmed:Pending:Retained |
   */
  lifecycleState: string;
  /**
   * The last reported health status of this instance. Healthy means that the instance is healthy
   * and should remain in service. Unhealthy means that the instance is unhealthy and Amazon EC2
   * Auto Scaling should terminate and replace it.
   */
  healthStatus: string;
  /**
   * The launch configuration used to launch the instance. This value is not available if you
   * attached the instance to the Auto Scaling group.
   */
  launchConfigurationName?: string;
  launchTemplate?: LaunchTemplateSpecification;
  /**
   * The ID of the Amazon Machine Image (AMI) associated with the instance. This field shows the
   * current AMI ID of the instance's root volume. It may differ from the original AMI used when the
   * instance was first launched. This field appears for: Instances with root volume replacements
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

export const autoScalingInstanceDetailsSchema: Schema<AutoScalingInstanceDetails> =
  s.object<AutoScalingInstanceDetails>(
    {
      instanceId: s.string(),
      instanceType: s.optional(s.string()),
      autoScalingGroupName: s.string(),
      availabilityZone: s.string(),
      availabilityZoneId: s.optional(s.string()),
      lifecycleState: s.string(),
      healthStatus: s.string(),
      launchConfigurationName: s.optional(s.string()),
      launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
      imageId: s.optional(s.string()),
      protectedFromScaleIn: s.boolean(),
      weightedCapacity: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        instanceType: "InstanceType",
        autoScalingGroupName: "AutoScalingGroupName",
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
