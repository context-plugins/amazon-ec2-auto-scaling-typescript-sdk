import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deletion protection setting for the Auto Scaling group. This setting helps safeguard your
 * Auto Scaling group and its instances by controlling whether the DeleteAutoScalingGroup operation
 * is allowed. When deletion protection is enabled, users cannot delete the Auto Scaling group
 * according to the specified protection level until the setting is changed back to a less
 * restrictive level. The valid values are none, prevent-force-deletion, and prevent-all-deletion.
 * Default: none For more information, see Configure deletion protection for your Amazon EC2 Auto
 * Scaling resources in the Amazon EC2 Au
 */
export const DeletionProtectionVariantEehtrr = {
  None: "none",
  PreventForceDeletion: "prevent-force-deletion",
  PreventAllDeletion: "prevent-all-deletion",
} as const;
export type DeletionProtectionVariantEehtrr =
  | (typeof DeletionProtectionVariantEehtrr)[keyof typeof DeletionProtectionVariantEehtrr]
  | (string & {});

export const deletionProtectionVariantEehtrrSchema: EnumSchema<DeletionProtectionVariantEehtrr> =
  s.enumOf<DeletionProtectionVariantEehtrr>(DeletionProtectionVariantEehtrr);
