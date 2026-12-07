import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsSchema, type Ebs } from "./ebs.js";

export type BlockDeviceMapping = {
  /**
   * The name of the instance store volume (virtual device) to attach to an instance at launch. The
   * name must be in the form ephemeralX where X is a number starting from zero (0), for example,
   * ephemeral0.
   */
  virtualName?: string;
  /**
   * The device name assigned to the volume (for example, /dev/sdh or xvdh). For more information,
   * see Device naming on Linux instances in the Amazon EC2 User Guide. To define a block device
   * mapping, set the device name and exactly one of the following properties: Ebs, NoDevice, or
   * VirtualName.
   */
  deviceName: string;
  ebs?: Ebs;
  /**
   * Setting this value to true prevents a volume that is included in the block device mapping of
   * the AMI from being mapped to the specified device name at launch. If NoDevice is true for the
   * root device, instances might fail the EC2 health check. In that case, Amazon EC2 Auto Scaling
   * launches replacement instances.
   */
  noDevice?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockDeviceMappingSchema: Schema<BlockDeviceMapping> = s.object<BlockDeviceMapping>(
  {
    virtualName: s.optional(s.string()),
    deviceName: s.string(),
    ebs: s.optional(s.lazy(() => ebsSchema)),
    noDevice: s.optional(s.boolean()),
    _keysMap: {
      virtualName: "VirtualName",
      deviceName: "DeviceName",
      ebs: "Ebs",
      noDevice: "NoDevice",
    },
  },
  { additionalProperties: s.json() },
);
