import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the behavior that you want Amazon EC2 Auto Scaling to use if instances protected from
 * scale in are found. The following lists the valid values: Refresh Amazon EC2 Auto Scaling
 * replaces instances that are protected from scale in. Ignore Amazon EC2 Auto Scaling ignores
 * instances that are protected from scale in and continues to replace instances that are not
 * protected. Wait (default) Amazon EC2 Auto Scaling waits one hour for you to remove scale-in
 * protection. Otherwise, the instance refresh will fail.
 */
export const ScaleInProtectedInstances = {
  Refresh: "Refresh",
  Ignore: "Ignore",
  Wait: "Wait",
} as const;
export type ScaleInProtectedInstances =
  | (typeof ScaleInProtectedInstances)[keyof typeof ScaleInProtectedInstances]
  | (string & {});

export const scaleInProtectedInstancesSchema: EnumSchema<ScaleInProtectedInstances> =
  s.enumOf<ScaleInProtectedInstances>(ScaleInProtectedInstances);
