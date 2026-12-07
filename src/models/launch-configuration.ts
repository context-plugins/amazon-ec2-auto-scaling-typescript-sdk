import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockDeviceMappingSchema, type BlockDeviceMapping } from "./block-device-mapping.js";
import { instanceMetadataOptionsSchema, type InstanceMetadataOptions } from "./instance-metadata-options.js";
import { instanceMonitoringSchema, type InstanceMonitoring } from "./instance-monitoring.js";

export type LaunchConfiguration = {
  /** The name of the launch configuration. */
  launchConfigurationName: string;
  /** The Amazon Resource Name (ARN) of the launch configuration. */
  launchConfigurationArn?: string;
  /**
   * The ID of the Amazon Machine Image (AMI) to use to launch your EC2 instances. For more
   * information, see Find a Linux AMI in the Amazon EC2 User Guide.
   */
  imageId: string;
  /**
   * The name of the key pair. For more information, see Amazon EC2 key pairs and Amazon EC2
   * instances in the Amazon EC2 User Guide.
   */
  keyName?: string;
  /**
   * A list that contains the security groups to assign to the instances in the Auto Scaling group.
   * For more information, see Control traffic to your Amazon Web Services resources using security
   * groups in the Amazon Virtual Private Cloud User Guide.
   */
  securityGroups?: string[];
  /** Available for backward compatibility. */
  classicLinkVpcId?: string;
  /** Available for backward compatibility. */
  classicLinkVpcSecurityGroups?: string[];
  /**
   * The user data to make available to the launched EC2 instances. For more information, see
   * Instance metadata and user data in the Amazon EC2 User Guide. If you are using a command line
   * tool, base64-encoding is performed for you, and you can load the text from a file. Otherwise,
   * you must provide base64-encoded text. User data is limited to 16 KB.
   */
  userData?: string;
  /**
   * The instance type for the instances. For information about available instance types, see
   * Available instance types in the Amazon EC2 User Guide.
   */
  instanceType: string;
  /** The ID of the kernel associated with the AMI. */
  kernelId?: string;
  /** The ID of the RAM disk associated with the AMI. */
  ramdiskId?: string;
  /**
   * The block device mapping entries that define the block devices to attach to the instances at
   * launch. By default, the block devices specified in the block device mapping for the AMI are
   * used. For more information, see Block device mappings in the Amazon EC2 User Guide.
   */
  blockDeviceMappings?: BlockDeviceMapping[];
  instanceMonitoring?: InstanceMonitoring;
  /**
   * The maximum hourly price to be paid for any Spot Instance launched to fulfill the request. Spot
   * Instances are launched when the price you specify exceeds the current Spot price. For more
   * information, see Requesting Spot Instances for fault-tolerant and flexible applications in the
   * Amazon EC2 Auto Scaling User Guide.
   */
  spotPrice?: string;
  /**
   * The name or the Amazon Resource Name (ARN) of the instance profile associated with the IAM role
   * for the instance. The instance profile contains the IAM role. For more information, see IAM
   * role for applications that run on Amazon EC2 instances in the Amazon EC2 Auto Scaling User
   * Guide.
   */
  iamInstanceProfile?: string;
  /** The creation date and time for the launch configuration. */
  createdTime: Date;
  /**
   * Specifies whether the launch configuration is optimized for EBS I/O (true) or not (false). For
   * more information, see Amazon EBS-optimized instances in the Amazon EC2 User Guide.
   */
  ebsOptimized?: boolean;
  /**
   * Specifies whether to assign a public IPv4 address to the group's instances. If the instance is
   * launched into a default subnet, the default is to assign a public IPv4 address, unless you
   * disabled the option to assign a public IPv4 address on the subnet. If the instance is launched
   * into a nondefault subnet, the default is not to assign a public IPv4 address, unless you
   * enabled the option to assign a public IPv4 address on the subnet. For more information, see
   * Provide network connectivity for your Auto Scaling instances using Amazon VPC in the Amazon EC2
   * Auto Scaling User Guide.
   */
  associatePublicIpAddress?: boolean;
  /**
   * The tenancy of the instance, either default or dedicated. An instance with dedicated tenancy
   * runs on isolated, single-tenant hardware and can only be launched into a VPC.
   */
  placementTenancy?: string;
  metadataOptions?: InstanceMetadataOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchConfigurationSchema: Schema<LaunchConfiguration> = s.object<LaunchConfiguration>(
  {
    launchConfigurationName: s.string(),
    launchConfigurationArn: s.optional(s.string()),
    imageId: s.string(),
    keyName: s.optional(s.string()),
    securityGroups: s.optional(s.array(s.string())),
    classicLinkVpcId: s.optional(s.string()),
    classicLinkVpcSecurityGroups: s.optional(s.array(s.string())),
    userData: s.optional(s.string()),
    instanceType: s.string(),
    kernelId: s.optional(s.string()),
    ramdiskId: s.optional(s.string()),
    blockDeviceMappings: s.optional(s.array(s.lazy(() => blockDeviceMappingSchema))),
    instanceMonitoring: s.optional(s.lazy(() => instanceMonitoringSchema)),
    spotPrice: s.optional(s.string()),
    iamInstanceProfile: s.optional(s.string()),
    createdTime: s.dateTime(),
    ebsOptimized: s.optional(s.boolean()),
    associatePublicIpAddress: s.optional(s.boolean()),
    placementTenancy: s.optional(s.string()),
    metadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsSchema)),
    _keysMap: {
      launchConfigurationName: "LaunchConfigurationName",
      launchConfigurationArn: "LaunchConfigurationARN",
      imageId: "ImageId",
      keyName: "KeyName",
      securityGroups: "SecurityGroups",
      classicLinkVpcId: "ClassicLinkVPCId",
      classicLinkVpcSecurityGroups: "ClassicLinkVPCSecurityGroups",
      userData: "UserData",
      instanceType: "InstanceType",
      kernelId: "KernelId",
      ramdiskId: "RamdiskId",
      blockDeviceMappings: "BlockDeviceMappings",
      instanceMonitoring: "InstanceMonitoring",
      spotPrice: "SpotPrice",
      iamInstanceProfile: "IamInstanceProfile",
      createdTime: "CreatedTime",
      ebsOptimized: "EbsOptimized",
      associatePublicIpAddress: "AssociatePublicIpAddress",
      placementTenancy: "PlacementTenancy",
      metadataOptions: "MetadataOptions",
    },
  },
  { additionalProperties: s.json() },
);
