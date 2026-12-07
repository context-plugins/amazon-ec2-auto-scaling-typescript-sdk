import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scaling status of the resource. Active - The scaling configuration is active. Inactive - The
 * scaling configuration is not active because the scaling plan is being created or the scaling
 * configuration could not be applied. Check the status message for more information.
 * PartiallyActive - The scaling configuration is partially active because the scaling plan is being
 * created or deleted or the scaling configuration could not be fully applied. Check the status
 * message for more information.
 */
export const ScalingStatusCode = {
  Inactive: "Inactive",
  PartiallyActive: "PartiallyActive",
  Active: "Active",
} as const;
export type ScalingStatusCode = (typeof ScalingStatusCode)[keyof typeof ScalingStatusCode] | (string & {});

export const scalingStatusCodeSchema: EnumSchema<ScalingStatusCode> =
  s.enumOf<ScalingStatusCode>(ScalingStatusCode);
