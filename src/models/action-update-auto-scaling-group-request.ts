import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  availabilityZoneDistributionSchema,
  type AvailabilityZoneDistribution,
} from "./availability-zone-distribution.js";
import {
  availabilityZoneImpairmentPolicySchema,
  type AvailabilityZoneImpairmentPolicy,
} from "./availability-zone-impairment-policy.js";
import {
  capacityReservationSpecificationSchema,
  type CapacityReservationSpecification,
} from "./capacity-reservation-specification.js";
import {
  deletionProtectionVariantEehtrrSchema,
  type DeletionProtectionVariantEehtrr,
} from "./deletion-protection-variant-eehtrr.js";
import { instanceLifecyclePolicySchema, type InstanceLifecyclePolicy } from "./instance-lifecycle-policy.js";
import {
  instanceMaintenancePolicySchema,
  type InstanceMaintenancePolicy,
} from "./instance-maintenance-policy.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import { mixedInstancesPolicySchema, type MixedInstancesPolicy } from "./mixed-instances-policy.js";

export type ActionUpdateAutoScalingGroupRequest = {
  /** @default "UpdateAutoScalingGroup" */
  action?: "UpdateAutoScalingGroup";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The name of the launch configuration. If you specify LaunchConfigurationName in your update
   * request, you can't specify LaunchTemplate or MixedInstancesPolicy.
   */
  launchConfigurationName?: string;
  launchTemplate?: LaunchTemplateSpecification;
  mixedInstancesPolicy?: MixedInstancesPolicy;
  /** The minimum size of the Auto Scaling group. */
  minSize?: number;
  /**
   * The maximum size of the Auto Scaling group. With a mixed instances policy that uses instance
   * weighting, Amazon EC2 Auto Scaling may need to go above MaxSize to meet your capacity
   * requirements. In this event, Amazon EC2 Auto Scaling will never go above MaxSize by more than
   * your largest instance weight (weights that define how many units each instance contributes to
   * the desired capacity of the group).
   */
  maxSize?: number;
  /**
   * The desired capacity is the initial capacity of the Auto Scaling group after this operation
   * completes and the capacity it attempts to maintain. This number must be greater than or equal
   * to the minimum size of the group and less than or equal to the maximum size of the group.
   */
  desiredCapacity?: number;
  /**
   * Only needed if you use simple scaling policies. The amount of time, in seconds, between one
   * scaling activity ending and another one starting due to simple scaling policies. For more
   * information, see Scaling cooldowns for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling
   * User Guide.
   */
  defaultCooldown?: number;
  /** One or more Availability Zones for the group. */
  availabilityZones?: string[];
  /**
   * A list of Availability Zone IDs for the Auto Scaling group. You cannot specify both
   * AvailabilityZones and AvailabilityZoneIds in the same request.
   */
  availabilityZoneIds?: string[];
  /**
   * A comma-separated value string of one or more health check types. The valid values are EC2,
   * EBS, ELB, and VPC_LATTICE. EC2 is the default health check and cannot be disabled. For more
   * information, see Health checks for instances in an Auto Scaling group in the Amazon EC2 Auto
   * Scaling User Guide. Only specify EC2 if you must clear a value that was previously set.
   */
  healthCheckType?: string;
  /**
   * The amount of time, in seconds, that Amazon EC2 Auto Scaling waits before checking the health
   * status of an EC2 instance that has come into service and marking it unhealthy due to a failed
   * health check. This is useful if your instances do not immediately pass their health checks
   * after they enter the InService state. For more information, see Set the health check grace
   * period for an Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   */
  healthCheckGracePeriod?: number;
  /**
   * The name of an existing placement group into which to launch your instances. To remove the
   * placement group setting, pass an empty string for placement-group. For more information about
   * placement groups, see Placement groups in the Amazon EC2 User Guide. A cluster placement group
   * is a logical grouping of instances within a single Availability Zone. You cannot specify
   * multiple Availability Zones and a cluster placement group.
   */
  placementGroup?: string;
  /**
   * A comma-separated list of subnet IDs for a virtual private cloud (VPC). If you specify
   * VPCZoneIdentifier with AvailabilityZones, the subnets that you specify must reside in those
   * Availability Zones.
   */
  vpcZoneIdentifier?: string;
  /**
   * A policy or a list of policies that are used to select the instances to terminate. The policies
   * are executed in the order that you list them. For more information, see Configure termination
   * policies for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide. Valid values:
   * Default | AllocationStrategy | ClosestToNextInstanceHour | NewestInstance | OldestInstance |
   * OldestLaunchConfiguration | OldestLaunchTemplate |
   * arn:aws:lambda:region:account-id:function:my-function:my-alias
   */
  terminationPolicies?: string[];
  /**
   * Indicates whether newly launched instances are protected from termination by Amazon EC2 Auto
   * Scaling when scaling in. For more information about preventing instances from terminating on
   * scale in, see Use instance scale-in protection in the Amazon EC2 Auto Scaling User Guide.
   */
  newInstancesProtectedFromScaleIn?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to
   * call other Amazon Web Services on your behalf. For more information, see Service-linked roles
   * in the Amazon EC2 Auto Scaling User Guide.
   */
  serviceLinkedRoleArn?: string;
  /**
   * The maximum amount of time, in seconds, that an instance can be in service. The default is
   * null. If specified, the value must be either 0 or a number equal to or greater than 86,400
   * seconds (1 day). To clear a previously set value, specify a new value of 0. For more
   * information, see Replacing Auto Scaling instances based on maximum instance lifetime in the
   * Amazon EC2 Auto Scaling User Guide.
   */
  maxInstanceLifetime?: number;
  /**
   * Enables or disables Capacity Rebalancing. If Capacity Rebalancing is disabled, proactive
   * replacement of at-risk Spot Instances does not occur. For more information, see Capacity
   * Rebalancing in Auto Scaling to replace at-risk Spot Instances in the Amazon EC2 Auto Scaling
   * User Guide. To suspend rebalancing across Availability Zones, use the SuspendProcesses API.
   */
  capacityRebalance?: boolean;
  /** Reserved. */
  context?: string;
  /**
   * The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling
   * supports DesiredCapacityType for attribute-based instance type selection only. For more
   * information, see Create a mixed instances group using attribute-based instance type selection
   * in the Amazon EC2 Auto Scaling User Guide. By default, Amazon EC2 Auto Scaling specifies units,
   * which translates into number of instances. Valid values: units | vcpu | memory-mib
   */
  desiredCapacityType?: string;
  /**
   * The amount of time, in seconds, until a new instance is considered to have finished
   * initializing and resource consumption to become stable after it enters the InService state.
   * During an instance refresh, Amazon EC2 Auto Scaling waits for the warm-up period after it
   * replaces an instance before it moves on to replacing the next instance. Amazon EC2 Auto Scaling
   * also waits for the warm-up period before aggregating the metrics for new instances with
   * existing instances in the Amazon CloudWatch metrics that are used for scaling, resulting in
   * more reliable usage data. For more information, see Set th
   */
  defaultInstanceWarmup?: number;
  instanceMaintenancePolicy?: InstanceMaintenancePolicy;
  availabilityZoneDistribution?: AvailabilityZoneDistribution;
  availabilityZoneImpairmentPolicy?: AvailabilityZoneImpairmentPolicy;
  /**
   * If you enable zonal shift with cross-zone disabled load balancers, capacity could become
   * imbalanced across Availability Zones. To skip the validation, specify true. For more
   * information, see Auto Scaling group zonal shift in the Amazon EC2 Auto Scaling User Guide.
   */
  skipZonalShiftValidation?: boolean;
  capacityReservationSpecification?: CapacityReservationSpecification;
  instanceLifecyclePolicy?: InstanceLifecyclePolicy;
  /**
   * The deletion protection setting for the Auto Scaling group. This setting helps safeguard your
   * Auto Scaling group and its instances by controlling whether the DeleteAutoScalingGroup
   * operation is allowed. When deletion protection is enabled, users cannot delete the Auto Scaling
   * group according to the specified protection level until the setting is changed back to a less
   * restrictive level. The valid values are none, prevent-force-deletion, and prevent-all-deletion.
   * Default: none For more information, see Configure deletion protection for your Amazon EC2 Auto
   * Scaling resources in the Amazon EC2 Au
   */
  deletionProtection?: DeletionProtectionVariantEehtrr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateAutoScalingGroupRequestSchema: Schema<ActionUpdateAutoScalingGroupRequest> =
  s.object<ActionUpdateAutoScalingGroupRequest>(
    {
      action: s.defaulted(s.literal("UpdateAutoScalingGroup"), "UpdateAutoScalingGroup"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      launchConfigurationName: s.optional(s.string()),
      launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
      mixedInstancesPolicy: s.optional(s.lazy(() => mixedInstancesPolicySchema)),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      desiredCapacity: s.optional(s.int()),
      defaultCooldown: s.optional(s.int()),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      healthCheckType: s.optional(s.string()),
      healthCheckGracePeriod: s.optional(s.int()),
      placementGroup: s.optional(s.string()),
      vpcZoneIdentifier: s.optional(s.string()),
      terminationPolicies: s.optional(s.array(s.string())),
      newInstancesProtectedFromScaleIn: s.optional(s.boolean()),
      serviceLinkedRoleArn: s.optional(s.string()),
      maxInstanceLifetime: s.optional(s.int()),
      capacityRebalance: s.optional(s.boolean()),
      context: s.optional(s.string()),
      desiredCapacityType: s.optional(s.string()),
      defaultInstanceWarmup: s.optional(s.int()),
      instanceMaintenancePolicy: s.optional(s.lazy(() => instanceMaintenancePolicySchema)),
      availabilityZoneDistribution: s.optional(s.lazy(() => availabilityZoneDistributionSchema)),
      availabilityZoneImpairmentPolicy: s.optional(s.lazy(() => availabilityZoneImpairmentPolicySchema)),
      skipZonalShiftValidation: s.optional(s.boolean()),
      capacityReservationSpecification: s.optional(s.lazy(() => capacityReservationSpecificationSchema)),
      instanceLifecyclePolicy: s.optional(s.lazy(() => instanceLifecyclePolicySchema)),
      deletionProtection: s.optional(s.lazy(() => deletionProtectionVariantEehtrrSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        launchConfigurationName: "LaunchConfigurationName",
        launchTemplate: "LaunchTemplate",
        mixedInstancesPolicy: "MixedInstancesPolicy",
        minSize: "MinSize",
        maxSize: "MaxSize",
        desiredCapacity: "DesiredCapacity",
        defaultCooldown: "DefaultCooldown",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
        healthCheckType: "HealthCheckType",
        healthCheckGracePeriod: "HealthCheckGracePeriod",
        placementGroup: "PlacementGroup",
        vpcZoneIdentifier: "VPCZoneIdentifier",
        terminationPolicies: "TerminationPolicies",
        newInstancesProtectedFromScaleIn: "NewInstancesProtectedFromScaleIn",
        serviceLinkedRoleArn: "ServiceLinkedRoleARN",
        maxInstanceLifetime: "MaxInstanceLifetime",
        capacityRebalance: "CapacityRebalance",
        context: "Context",
        desiredCapacityType: "DesiredCapacityType",
        defaultInstanceWarmup: "DefaultInstanceWarmup",
        instanceMaintenancePolicy: "InstanceMaintenancePolicy",
        availabilityZoneDistribution: "AvailabilityZoneDistribution",
        availabilityZoneImpairmentPolicy: "AvailabilityZoneImpairmentPolicy",
        skipZonalShiftValidation: "SkipZonalShiftValidation",
        capacityReservationSpecification: "CapacityReservationSpecification",
        instanceLifecyclePolicy: "InstanceLifecyclePolicy",
        deletionProtection: "DeletionProtection",
      },
    },
    { additionalProperties: s.json() },
  );
