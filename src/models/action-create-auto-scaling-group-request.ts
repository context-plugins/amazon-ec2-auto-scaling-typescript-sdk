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
import {
  lifecycleHookSpecificationSchema,
  type LifecycleHookSpecification,
} from "./lifecycle-hook-specification.js";
import { mixedInstancesPolicySchema, type MixedInstancesPolicy } from "./mixed-instances-policy.js";
import { operatorSchema, type Operator } from "./operator.js";
import { tagSchema, type Tag } from "./tag.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";

export type ActionCreateAutoScalingGroupRequest = {
  /** @default "CreateAutoScalingGroup" */
  action?: "CreateAutoScalingGroup";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The name of the Auto Scaling group. This name must be unique per Region per account. The name
   * can contain any ASCII character 33 to 126 including most punctuation characters, digits, and
   * upper and lowercased letters. You cannot use a colon (:) in the name.
   */
  autoScalingGroupName: string;
  /**
   * The name of the launch configuration to use to launch instances. Conditional: You must specify
   * either a launch template (LaunchTemplate or MixedInstancesPolicy) or a launch configuration
   * (LaunchConfigurationName or InstanceId).
   */
  launchConfigurationName?: string;
  launchTemplate?: LaunchTemplateSpecification;
  mixedInstancesPolicy?: MixedInstancesPolicy;
  /**
   * The ID of the instance used to base the launch configuration on. If specified, Amazon EC2 Auto
   * Scaling uses the configuration values from the specified instance to create a new launch
   * configuration. To get the instance ID, use the Amazon EC2 DescribeInstances API operation. For
   * more information, see Create an Auto Scaling group using parameters from an existing instance
   * in the Amazon EC2 Auto Scaling User Guide.
   */
  instanceId?: string;
  /** The minimum size of the group. */
  minSize: number;
  /**
   * The maximum size of the group. With a mixed instances policy that uses instance weighting,
   * Amazon EC2 Auto Scaling may need to go above MaxSize to meet your capacity requirements. In
   * this event, Amazon EC2 Auto Scaling will never go above MaxSize by more than your largest
   * instance weight (weights that define how many units each instance contributes to the desired
   * capacity of the group).
   */
  maxSize: number;
  /**
   * The desired capacity is the initial capacity of the Auto Scaling group at the time of its
   * creation and the capacity it attempts to maintain. It can scale beyond this capacity if you
   * configure auto scaling. This number must be greater than or equal to the minimum size of the
   * group and less than or equal to the maximum size of the group. If you do not specify a desired
   * capacity, the default is the minimum size of the group.
   */
  desiredCapacity?: number;
  /**
   * Only needed if you use simple scaling policies. The amount of time, in seconds, between one
   * scaling activity ending and another one starting due to simple scaling policies. For more
   * information, see Scaling cooldowns for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling
   * User Guide. Default: 300 seconds
   */
  defaultCooldown?: number;
  /**
   * A list of Availability Zones where instances in the Auto Scaling group can be created. Used for
   * launching into the default VPC subnet in each Availability Zone when not using the
   * VPCZoneIdentifier property, or for attaching a network interface when an existing network
   * interface ID is specified in a launch template.
   */
  availabilityZones?: string[];
  /**
   * A list of Availability Zone IDs where the Auto Scaling group can launch instances. You cannot
   * specify both AvailabilityZones and AvailabilityZoneIds in the same request.
   */
  availabilityZoneIds?: string[];
  /**
   * A list of Classic Load Balancers associated with this Auto Scaling group. For Application Load
   * Balancers, Network Load Balancers, and Gateway Load Balancers, specify the TargetGroupARNs
   * property instead.
   */
  loadBalancerNames?: string[];
  /**
   * The Amazon Resource Names (ARN) of the Elastic Load Balancing target groups to associate with
   * the Auto Scaling group. Instances are registered as targets with the target groups. The target
   * groups receive incoming traffic and route requests to one or more registered targets. For more
   * information, see Use Elastic Load Balancing to distribute traffic across the instances in your
   * Auto Scaling group in the Amazon EC2 Auto Scaling User Guide.
   */
  targetGroupArNs?: string[];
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
   * period for an Auto Scaling group in the Amazon EC2 Auto Scaling User Guide. Default: 0 seconds
   */
  healthCheckGracePeriod?: number;
  /**
   * The name of the placement group into which to launch your instances. For more information, see
   * Placement groups in the Amazon EC2 User Guide. A cluster placement group is a logical grouping
   * of instances within a single Availability Zone. You cannot specify multiple Availability Zones
   * and a cluster placement group.
   */
  placementGroup?: string;
  /**
   * A comma-separated list of subnet IDs for a virtual private cloud (VPC) where instances in the
   * Auto Scaling group can be created. If you specify VPCZoneIdentifier with AvailabilityZones, the
   * subnets that you specify must reside in those Availability Zones.
   */
  vpcZoneIdentifier?: string;
  /**
   * A policy or a list of policies that are used to select the instance to terminate. These
   * policies are executed in the order that you list them. For more information, see Configure
   * termination policies for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   * Valid values: Default | AllocationStrategy | ClosestToNextInstanceHour | NewestInstance |
   * OldestInstance | OldestLaunchConfiguration | OldestLaunchTemplate |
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
   * Indicates whether Capacity Rebalancing is enabled. Otherwise, Capacity Rebalancing is disabled.
   * When you turn on Capacity Rebalancing, Amazon EC2 Auto Scaling attempts to launch a Spot
   * Instance whenever Amazon EC2 notifies that a Spot Instance is at an elevated risk of
   * interruption. After launching a new instance, it then terminates an old instance. For more
   * information, see Use Capacity Rebalancing to handle Amazon EC2 Spot Interruptions in the in the
   * Amazon EC2 Auto Scaling User Guide.
   */
  capacityRebalance?: boolean;
  /** One or more lifecycle hooks to add to the Auto Scaling group before instances are launched. */
  lifecycleHookSpecificationList?: LifecycleHookSpecification[];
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
  /**
   * One or more tags. You can tag your Auto Scaling group and propagate the tags to the Amazon EC2
   * instances it launches. Tags are not propagated to Amazon EBS volumes. To add tags to Amazon EBS
   * volumes, specify the tags in a launch template but use caution. If the launch template
   * specifies an instance tag with a key that is also specified for the Auto Scaling group, Amazon
   * EC2 Auto Scaling overrides the value of that instance tag with the value specified by the Auto
   * Scaling group. For more information, see Tag Auto Scaling groups and instances in the Amazon
   * EC2 Auto Scaling User Guide.
   */
  tags?: Tag[];
  /**
   * The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to
   * call other Amazon Web Services service on your behalf. By default, Amazon EC2 Auto Scaling uses
   * a service-linked role named AWSServiceRoleForAutoScaling, which it creates if it does not
   * exist. For more information, see Service-linked roles in the Amazon EC2 Auto Scaling User
   * Guide.
   */
  serviceLinkedRoleArn?: string;
  /**
   * The maximum amount of time, in seconds, that an instance can be in service. The default is
   * null. If specified, the value must be either 0 or a number equal to or greater than 86,400
   * seconds (1 day). For more information, see Replace Auto Scaling instances based on maximum
   * instance lifetime in the Amazon EC2 Auto Scaling User Guide.
   */
  maxInstanceLifetime?: number;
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
  /**
   * The list of traffic sources to attach to this Auto Scaling group. You can use any of the
   * following as traffic sources for an Auto Scaling group: Classic Load Balancer, Application Load
   * Balancer, Gateway Load Balancer, Network Load Balancer, and VPC Lattice.
   */
  trafficSources?: TrafficSourceIdentifier[];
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
  operator?: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateAutoScalingGroupRequestSchema: Schema<ActionCreateAutoScalingGroupRequest> =
  s.object<ActionCreateAutoScalingGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateAutoScalingGroup"), "CreateAutoScalingGroup"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      launchConfigurationName: s.optional(s.string()),
      launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
      mixedInstancesPolicy: s.optional(s.lazy(() => mixedInstancesPolicySchema)),
      instanceId: s.optional(s.string()),
      minSize: s.int(),
      maxSize: s.int(),
      desiredCapacity: s.optional(s.int()),
      defaultCooldown: s.optional(s.int()),
      availabilityZones: s.optional(s.array(s.string())),
      availabilityZoneIds: s.optional(s.array(s.string())),
      loadBalancerNames: s.optional(s.array(s.string())),
      targetGroupArNs: s.optional(s.array(s.string())),
      healthCheckType: s.optional(s.string()),
      healthCheckGracePeriod: s.optional(s.int()),
      placementGroup: s.optional(s.string()),
      vpcZoneIdentifier: s.optional(s.string()),
      terminationPolicies: s.optional(s.array(s.string())),
      newInstancesProtectedFromScaleIn: s.optional(s.boolean()),
      capacityRebalance: s.optional(s.boolean()),
      lifecycleHookSpecificationList: s.optional(s.array(s.lazy(() => lifecycleHookSpecificationSchema))),
      deletionProtection: s.optional(s.lazy(() => deletionProtectionVariantEehtrrSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      serviceLinkedRoleArn: s.optional(s.string()),
      maxInstanceLifetime: s.optional(s.int()),
      context: s.optional(s.string()),
      desiredCapacityType: s.optional(s.string()),
      defaultInstanceWarmup: s.optional(s.int()),
      trafficSources: s.optional(s.array(s.lazy(() => trafficSourceIdentifierSchema))),
      instanceMaintenancePolicy: s.optional(s.lazy(() => instanceMaintenancePolicySchema)),
      availabilityZoneDistribution: s.optional(s.lazy(() => availabilityZoneDistributionSchema)),
      availabilityZoneImpairmentPolicy: s.optional(s.lazy(() => availabilityZoneImpairmentPolicySchema)),
      skipZonalShiftValidation: s.optional(s.boolean()),
      capacityReservationSpecification: s.optional(s.lazy(() => capacityReservationSpecificationSchema)),
      instanceLifecyclePolicy: s.optional(s.lazy(() => instanceLifecyclePolicySchema)),
      operator: s.optional(s.lazy(() => operatorSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        launchConfigurationName: "LaunchConfigurationName",
        launchTemplate: "LaunchTemplate",
        mixedInstancesPolicy: "MixedInstancesPolicy",
        instanceId: "InstanceId",
        minSize: "MinSize",
        maxSize: "MaxSize",
        desiredCapacity: "DesiredCapacity",
        defaultCooldown: "DefaultCooldown",
        availabilityZones: "AvailabilityZones",
        availabilityZoneIds: "AvailabilityZoneIds",
        loadBalancerNames: "LoadBalancerNames",
        targetGroupArNs: "TargetGroupARNs",
        healthCheckType: "HealthCheckType",
        healthCheckGracePeriod: "HealthCheckGracePeriod",
        placementGroup: "PlacementGroup",
        vpcZoneIdentifier: "VPCZoneIdentifier",
        terminationPolicies: "TerminationPolicies",
        newInstancesProtectedFromScaleIn: "NewInstancesProtectedFromScaleIn",
        capacityRebalance: "CapacityRebalance",
        lifecycleHookSpecificationList: "LifecycleHookSpecificationList",
        deletionProtection: "DeletionProtection",
        tags: "Tags",
        serviceLinkedRoleArn: "ServiceLinkedRoleARN",
        maxInstanceLifetime: "MaxInstanceLifetime",
        context: "Context",
        desiredCapacityType: "DesiredCapacityType",
        defaultInstanceWarmup: "DefaultInstanceWarmup",
        trafficSources: "TrafficSources",
        instanceMaintenancePolicy: "InstanceMaintenancePolicy",
        availabilityZoneDistribution: "AvailabilityZoneDistribution",
        availabilityZoneImpairmentPolicy: "AvailabilityZoneImpairmentPolicy",
        skipZonalShiftValidation: "SkipZonalShiftValidation",
        capacityReservationSpecification: "CapacityReservationSpecification",
        instanceLifecyclePolicy: "InstanceLifecyclePolicy",
        operator: "Operator",
      },
    },
    { additionalProperties: s.json() },
  );
