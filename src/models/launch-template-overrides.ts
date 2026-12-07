import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceRequirementsSchema, type InstanceRequirements } from "./instance-requirements.js";
import {
  launchTemplateSpecificationSchema,
  type LaunchTemplateSpecification,
} from "./launch-template-specification.js";

export type LaunchTemplateOverrides = {
  /**
   * The instance type, such as m3.xlarge. You must specify an instance type that is supported in
   * your requested Region and Availability Zones. For more information, see Instance types in the
   * Amazon EC2 User Guide. You can specify up to 40 instance types per Auto Scaling group.
   */
  instanceType?: string;
  /**
   * If you provide a list of instance types to use, you can specify the number of capacity units
   * provided by each instance type in terms of virtual CPUs, memory, storage, throughput, or other
   * relative performance characteristic. When a Spot or On-Demand Instance is launched, the
   * capacity units count toward the desired capacity. Amazon EC2 Auto Scaling launches instances
   * until the desired capacity is totally fulfilled, even if this results in an overage. For
   * example, if there are two units remaining to fulfill capacity, and Amazon EC2 Auto Scaling can
   * only launch an instance with a WeightedCapacity
   */
  weightedCapacity?: string;
  launchTemplateSpecification?: LaunchTemplateSpecification;
  instanceRequirements?: InstanceRequirements;
  /**
   * The ID of the Amazon Machine Image (AMI) to use for instances launched with this override. When
   * using Instance Refresh with ReplaceRootVolume strategy, this specifies the AMI for root volume
   * replacement operations. For ReplaceRootVolume operations: All overrides in the
   * MixedInstancesPolicy must specify an ImageId The AMI must contain only a single root volume
   * Root volume replacement doesn't support multi-volume AMIs
   */
  imageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateOverridesSchema: Schema<LaunchTemplateOverrides> =
  s.object<LaunchTemplateOverrides>(
    {
      instanceType: s.optional(s.string()),
      weightedCapacity: s.optional(s.string()),
      launchTemplateSpecification: s.optional(s.lazy(() => launchTemplateSpecificationSchema)),
      instanceRequirements: s.optional(s.lazy(() => instanceRequirementsSchema)),
      imageId: s.optional(s.string()),
      _keysMap: {
        instanceType: "InstanceType",
        weightedCapacity: "WeightedCapacity",
        launchTemplateSpecification: "LaunchTemplateSpecification",
        instanceRequirements: "InstanceRequirements",
        imageId: "ImageId",
      },
    },
    { additionalProperties: s.json() },
  );
