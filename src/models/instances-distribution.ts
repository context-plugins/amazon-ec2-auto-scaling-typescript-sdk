import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionSegmentSchema, type DistributionSegment } from "./distribution-segment.js";

export type InstancesDistribution = {
  /**
   * The allocation strategy to apply to your On-Demand Instances when they are launched. Possible
   * instance types are determined by the launch template overrides that you specify. The following
   * lists the valid values: lowest-price Uses price to determine which instance types are the
   * highest priority, launching the lowest priced instance types within an Availability Zone first.
   * This is the default value for Auto Scaling groups that specify InstanceRequirements.
   * prioritized You set the order of instance types for the launch template overrides from highest
   * to lowest priority (from first to last in the
   */
  onDemandAllocationStrategy?: string;
  /**
   * The minimum amount of the Auto Scaling group's capacity that must be fulfilled by On-Demand
   * Instances. This base portion is launched first as your group scales. This number has the same
   * unit of measurement as the group's desired capacity. If you change the default unit of
   * measurement (number of instances) by specifying weighted capacity values in your launch
   * template overrides list, or by changing the default desired capacity type setting of the group,
   * you must specify this number using the same unit of measurement. Default: 0
   */
  onDemandBaseCapacity?: number;
  /**
   * Controls the percentages of On-Demand Instances and Spot Instances for your additional capacity
   * beyond OnDemandBaseCapacity. Expressed as a number (for example, 20 specifies 20% On-Demand
   * Instances, 80% Spot Instances). If set to 100, only On-Demand Instances are used. Default: 100
   */
  onDemandPercentageAboveBaseCapacity?: number;
  /**
   * The allocation strategy to apply to your Spot Instances when they are launched. Possible
   * instance types are determined by the launch template overrides that you specify. The following
   * lists the valid values: capacity-optimized Requests Spot Instances using pools that are
   * optimally chosen based on the available Spot capacity. This strategy has the lowest risk of
   * interruption. To give certain instance types a higher chance of launching first, use
   * capacity-optimized-prioritized. capacity-optimized-prioritized You set the order of instance
   * types for the launch template overrides from highest to lo
   */
  spotAllocationStrategy?: string;
  /**
   * The number of Spot Instance pools across which to allocate your Spot Instances. The Spot pools
   * are determined from the different instance types in the overrides. Valid only when the
   * SpotAllocationStrategy is lowest-price. Value must be in the range of 1–20. Default: 2
   */
  spotInstancePools?: number;
  /**
   * The maximum price per unit hour that you are willing to pay for a Spot Instance. If your
   * maximum price is lower than the Spot price for the instance types that you selected, your Spot
   * Instances are not launched. We do not recommend specifying a maximum price because it can lead
   * to increased interruptions. When Spot Instances launch, you pay the current Spot price. To
   * remove a maximum price that you previously set, include the property but specify an empty
   * string ("") for the value. If you specify a maximum price, your instances will be interrupted
   * more frequently than if you do not specify one
   */
  spotMaxPrice?: string;
  /**
   * The Distribution Segments configuration. Each segment contains an ordered list of capacity
   * types to prioritize. For more information, see Use Distribution Segments to target multiple
   * capacity types in the Amazon EC2 Auto Scaling User Guide.
   */
  distributionSegments?: DistributionSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instancesDistributionSchema: Schema<InstancesDistribution> = s.object<InstancesDistribution>(
  {
    onDemandAllocationStrategy: s.optional(s.string()),
    onDemandBaseCapacity: s.optional(s.int()),
    onDemandPercentageAboveBaseCapacity: s.optional(s.int()),
    spotAllocationStrategy: s.optional(s.string()),
    spotInstancePools: s.optional(s.int()),
    spotMaxPrice: s.optional(s.string()),
    distributionSegments: s.optional(s.array(s.lazy(() => distributionSegmentSchema))),
    _keysMap: {
      onDemandAllocationStrategy: "OnDemandAllocationStrategy",
      onDemandBaseCapacity: "OnDemandBaseCapacity",
      onDemandPercentageAboveBaseCapacity: "OnDemandPercentageAboveBaseCapacity",
      spotAllocationStrategy: "SpotAllocationStrategy",
      spotInstancePools: "SpotInstancePools",
      spotMaxPrice: "SpotMaxPrice",
      distributionSegments: "DistributionSegments",
    },
  },
  { additionalProperties: s.json() },
);
