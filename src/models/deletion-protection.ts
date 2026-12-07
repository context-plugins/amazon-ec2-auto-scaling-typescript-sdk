import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The deletion protection setting for the Auto Scaling group. */
export const DeletionProtection = {
  None: "none",
  PreventForceDeletion: "prevent-force-deletion",
  PreventAllDeletion: "prevent-all-deletion",
} as const;
export type DeletionProtection = (typeof DeletionProtection)[keyof typeof DeletionProtection] | (string & {});

export const deletionProtectionSchema: EnumSchema<DeletionProtection> =
  s.enumOf<DeletionProtection>(DeletionProtection);
