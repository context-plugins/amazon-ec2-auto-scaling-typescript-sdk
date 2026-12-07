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
import { deletionProtectionSchema, type DeletionProtection } from "./deletion-protection.js";
import { enabledMetricSchema, type EnabledMetric } from "./enabled-metric.js";
import { instanceLifecyclePolicySchema, type InstanceLifecyclePolicy } from "./instance-lifecycle-policy.js";
import {
  instanceMaintenancePolicySchema,
  type InstanceMaintenancePolicy,
} from "./instance-maintenance-policy.js";
import { instanceSchema, type Instance } from "./instance.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";
import { mixedInstancesPolicySchema, type MixedInstancesPolicy } from "./mixed-instances-policy.js";
import { operatorSchema, type Operator } from "./operator.js";
import { suspendedProcessSchema, type SuspendedProcess } from "./suspended-process.js";
import { tagDescriptionSchema, type TagDescription } from "./tag-description.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";
import { warmPoolConfigurationSchema, type WarmPoolConfiguration } from "./warm-pool-configuration.js";

export type AutoScalingGroup = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The Amazon Resource Name (ARN) of the Auto Scaling group. */
  autoScalingGroupArn?: string;
  /** The name of the associated launch configuration for the Auto Scaling group. */
  launchConfigurationName?: string;
  launchTemplate?: LaunchTemplateSpecification;
  mixedInstancesPolicy?: MixedInstancesPolicy;
  /** The minimum size of the Auto Scaling group. */
  minSize: number;
  /** The maximum size of the Auto Scaling group. */
  maxSize: number;
  /** The desired size of the Auto Scaling group. */
  desiredCapacity: number;
  /** The predicted capacity of the group when it has a predictive scaling policy. */
  predictedCapacity?: number;
  /** The duration of the default cooldown period, in seconds, for the Auto Scaling group. */
  defaultCooldown: number;
  /** One or more Availability Zones for the Auto Scaling group. */
  availabilityZones: string[];
  /** The Availability Zone IDs where the Auto Scaling group can launch instances. */
  availabilityZoneIds?: string[];
  /** One or more load balancers associated with the group. */
  loadBalancerNames?: string[];
  /** The Amazon Resource Names (ARN) of the target groups for your load balancer. */
  targetGroupArNs?: string[];
  /** One or more comma-separated health check types for the Auto Scaling group. */
  healthCheckType: string;
  /** The duration of the health check grace period, in seconds, for the Auto Scaling group. */
  healthCheckGracePeriod?: number;
  /** The EC2 instances associated with the Auto Scaling group. */
  instances?: Instance[];
  /** The date and time the Auto Scaling group was created. */
  createdTime: Date;
  /** The suspended processes associated with the Auto Scaling group. */
  suspendedProcesses?: SuspendedProcess[];
  /**
   * The name of the placement group into which to launch EC2 instances for the Auto Scaling group.
   */
  placementGroup?: string;
  /** One or more comma-separated subnet IDs for the Auto Scaling group. */
  vpcZoneIdentifier?: string;
  /** The metrics enabled for the Auto Scaling group. */
  enabledMetrics?: EnabledMetric[];
  /**
   * The current state of the Auto Scaling group when the DeleteAutoScalingGroup operation is in
   * progress.
   */
  status?: string;
  /** The tags for the Auto Scaling group. */
  tags?: TagDescription[];
  /** The termination policies for the Auto Scaling group. */
  terminationPolicies?: string[];
  /**
   * Indicates whether newly launched EC2 instances are protected from termination when scaling in
   * for the Auto Scaling group. For more information about preventing instances from terminating on
   * scale in, see Use instance scale-in protection in the Amazon EC2 Auto Scaling User Guide.
   */
  newInstancesProtectedFromScaleIn?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the service-linked role that the Auto Scaling group uses to
   * call other Amazon Web Services on your behalf.
   */
  serviceLinkedRoleArn?: string;
  /**
   * The maximum amount of time, in seconds, that an EC2 instance can be in service for the Auto
   * Scaling group.
   */
  maxInstanceLifetime?: number;
  /** Indicates whether Capacity Rebalancing is enabled. */
  capacityRebalance?: boolean;
  warmPoolConfiguration?: WarmPoolConfiguration;
  /** The current size of the warm pool. */
  warmPoolSize?: number;
  /** Reserved. */
  context?: string;
  /**
   * The unit of measurement for the value specified for desired capacity. Amazon EC2 Auto Scaling
   * supports DesiredCapacityType for attribute-based instance type selection only.
   */
  desiredCapacityType?: string;
  /**
   * The duration of the default EC2 instance warmup time, in seconds, for the Auto Scaling group.
   */
  defaultInstanceWarmup?: number;
  /** The traffic sources associated with this Auto Scaling group. */
  trafficSources?: TrafficSourceIdentifier[];
  instanceMaintenancePolicy?: InstanceMaintenancePolicy;
  /** The deletion protection setting for the Auto Scaling group. */
  deletionProtection?: DeletionProtection;
  availabilityZoneDistribution?: AvailabilityZoneDistribution;
  availabilityZoneImpairmentPolicy?: AvailabilityZoneImpairmentPolicy;
  capacityReservationSpecification?: CapacityReservationSpecification;
  instanceLifecyclePolicy?: InstanceLifecyclePolicy;
  operator?: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupSchema: Schema<AutoScalingGroup> = s.object<AutoScalingGroup>(
  {
    autoScalingGroupName: s.string(),
    autoScalingGroupArn: s.optional(s.string()),
    launchConfigurationName: s.optional(s.string()),
    launchTemplate: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
    mixedInstancesPolicy: s.optional(s.lazy(() => mixedInstancesPolicySchema)),
    minSize: s.int(),
    maxSize: s.int(),
    desiredCapacity: s.int(),
    predictedCapacity: s.optional(s.int()),
    defaultCooldown: s.int(),
    availabilityZones: s.array(s.string()),
    availabilityZoneIds: s.optional(s.array(s.string())),
    loadBalancerNames: s.optional(s.array(s.string())),
    targetGroupArNs: s.optional(s.array(s.string())),
    healthCheckType: s.string(),
    healthCheckGracePeriod: s.optional(s.int()),
    instances: s.optional(s.array(s.lazy(() => instanceSchema))),
    createdTime: s.dateTime(),
    suspendedProcesses: s.optional(s.array(s.lazy(() => suspendedProcessSchema))),
    placementGroup: s.optional(s.string()),
    vpcZoneIdentifier: s.optional(s.string()),
    enabledMetrics: s.optional(s.array(s.lazy(() => enabledMetricSchema))),
    status: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagDescriptionSchema))),
    terminationPolicies: s.optional(s.array(s.string())),
    newInstancesProtectedFromScaleIn: s.optional(s.boolean()),
    serviceLinkedRoleArn: s.optional(s.string()),
    maxInstanceLifetime: s.optional(s.int()),
    capacityRebalance: s.optional(s.boolean()),
    warmPoolConfiguration: s.optional(s.lazy(() => warmPoolConfigurationSchema)),
    warmPoolSize: s.optional(s.int()),
    context: s.optional(s.string()),
    desiredCapacityType: s.optional(s.string()),
    defaultInstanceWarmup: s.optional(s.int()),
    trafficSources: s.optional(s.array(s.lazy(() => trafficSourceIdentifierSchema))),
    instanceMaintenancePolicy: s.optional(s.lazy(() => instanceMaintenancePolicySchema)),
    deletionProtection: s.optional(s.lazy(() => deletionProtectionSchema)),
    availabilityZoneDistribution: s.optional(s.lazy(() => availabilityZoneDistributionSchema)),
    availabilityZoneImpairmentPolicy: s.optional(s.lazy(() => availabilityZoneImpairmentPolicySchema)),
    capacityReservationSpecification: s.optional(s.lazy(() => capacityReservationSpecificationSchema)),
    instanceLifecyclePolicy: s.optional(s.lazy(() => instanceLifecyclePolicySchema)),
    operator: s.optional(s.lazy(() => operatorSchema)),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      autoScalingGroupArn: "AutoScalingGroupARN",
      launchConfigurationName: "LaunchConfigurationName",
      launchTemplate: "LaunchTemplate",
      mixedInstancesPolicy: "MixedInstancesPolicy",
      minSize: "MinSize",
      maxSize: "MaxSize",
      desiredCapacity: "DesiredCapacity",
      predictedCapacity: "PredictedCapacity",
      defaultCooldown: "DefaultCooldown",
      availabilityZones: "AvailabilityZones",
      availabilityZoneIds: "AvailabilityZoneIds",
      loadBalancerNames: "LoadBalancerNames",
      targetGroupArNs: "TargetGroupARNs",
      healthCheckType: "HealthCheckType",
      healthCheckGracePeriod: "HealthCheckGracePeriod",
      instances: "Instances",
      createdTime: "CreatedTime",
      suspendedProcesses: "SuspendedProcesses",
      placementGroup: "PlacementGroup",
      vpcZoneIdentifier: "VPCZoneIdentifier",
      enabledMetrics: "EnabledMetrics",
      status: "Status",
      tags: "Tags",
      terminationPolicies: "TerminationPolicies",
      newInstancesProtectedFromScaleIn: "NewInstancesProtectedFromScaleIn",
      serviceLinkedRoleArn: "ServiceLinkedRoleARN",
      maxInstanceLifetime: "MaxInstanceLifetime",
      capacityRebalance: "CapacityRebalance",
      warmPoolConfiguration: "WarmPoolConfiguration",
      warmPoolSize: "WarmPoolSize",
      context: "Context",
      desiredCapacityType: "DesiredCapacityType",
      defaultInstanceWarmup: "DefaultInstanceWarmup",
      trafficSources: "TrafficSources",
      instanceMaintenancePolicy: "InstanceMaintenancePolicy",
      deletionProtection: "DeletionProtection",
      availabilityZoneDistribution: "AvailabilityZoneDistribution",
      availabilityZoneImpairmentPolicy: "AvailabilityZoneImpairmentPolicy",
      capacityReservationSpecification: "CapacityReservationSpecification",
      instanceLifecyclePolicy: "InstanceLifecyclePolicy",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
