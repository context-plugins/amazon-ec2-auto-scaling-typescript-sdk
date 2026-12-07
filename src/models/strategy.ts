import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy to use for the instance refresh. This determines how instances in the Auto Scaling
 * group are updated. Default is Rolling. Rolling – Terminates instances and launches replacements
 * in batches ReplaceRootVolume – Updates instances by replacing only the root volume without
 * terminating the instance
 */
export const Strategy = {
  Rolling: "Rolling",
  ReplaceRootVolume: "ReplaceRootVolume",
} as const;
export type Strategy = (typeof Strategy)[keyof typeof Strategy] | (string & {});

export const strategySchema: EnumSchema<Strategy> = s.enumOf<Strategy>(Strategy);
