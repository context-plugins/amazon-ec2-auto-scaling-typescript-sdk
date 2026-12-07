import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ebs = {
  /** The snapshot ID of the volume to use. You must specify either a VolumeSize or a SnapshotId. */
  snapshotId?: string;
  /**
   * The volume size, in GiBs. The following are the supported volumes sizes for each volume type:
   * gp2 and gp3: 1-16,384 io1: 4-16,384 st1 and sc1: 125-16,384 standard: 1-1,024 You must specify
   * either a SnapshotId or a VolumeSize. If you specify both SnapshotId and VolumeSize, the volume
   * size must be equal or greater than the size of the snapshot.
   */
  volumeSize?: number;
  /**
   * The volume type. For more information, see Amazon EBS volume types in the Amazon EBS User
   * Guide. Valid values: standard | io1 | gp2 | st1 | sc1 | gp3
   */
  volumeType?: string;
  /**
   * Indicates whether the volume is deleted on instance termination. For Amazon EC2 Auto Scaling,
   * the default value is true.
   */
  deleteOnTermination?: boolean;
  /**
   * The number of input/output (I/O) operations per second (IOPS) to provision for the volume. For
   * gp3 and io1 volumes, this represents the number of IOPS that are provisioned for the volume.
   * For gp2 volumes, this represents the baseline performance of the volume and the rate at which
   * the volume accumulates I/O credits for bursting. The following are the supported values for
   * each volume type: gp3: 3,000-16,000 IOPS io1: 100-64,000 IOPS For io1 volumes, we guarantee
   * 64,000 IOPS only for Instances built on the Amazon Web Services Nitro System. Other instance
   * families guarantee performance up to 32,0
   */
  iops?: number;
  /**
   * Specifies whether the volume should be encrypted. Encrypted EBS volumes can only be attached to
   * instances that support Amazon EBS encryption. For more information, see Requirements for Amazon
   * EBS encryption in the Amazon EBS User Guide. If your AMI uses encrypted volumes, you can also
   * only launch it on supported instance types. If you are creating a volume from a snapshot, you
   * cannot create an unencrypted volume from an encrypted snapshot. Also, you cannot specify a KMS
   * key ID when using a launch configuration. If you enable encryption by default, the EBS volumes
   * that you create are always enc
   */
  encrypted?: boolean;
  /** The throughput (MiBps) to provision for a gp3 volume. */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsSchema: Schema<Ebs> = s.object<Ebs>(
  {
    snapshotId: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    volumeType: s.optional(s.string()),
    deleteOnTermination: s.optional(s.boolean()),
    iops: s.optional(s.int()),
    encrypted: s.optional(s.boolean()),
    throughput: s.optional(s.int()),
    _keysMap: {
      snapshotId: "SnapshotId",
      volumeSize: "VolumeSize",
      volumeType: "VolumeType",
      deleteOnTermination: "DeleteOnTermination",
      iops: "Iops",
      encrypted: "Encrypted",
      throughput: "Throughput",
    },
  },
  { additionalProperties: s.json() },
);
