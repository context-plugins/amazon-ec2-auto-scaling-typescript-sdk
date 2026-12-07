import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The strategy to use for the instance refresh. The default value is Rolling. */
export const StrategyVariantEcewff = {
  Rolling: "Rolling",
  ReplaceRootVolume: "ReplaceRootVolume",
} as const;
export type StrategyVariantEcewff =
  | (typeof StrategyVariantEcewff)[keyof typeof StrategyVariantEcewff]
  | (string & {});

export const strategyVariantEcewffSchema: EnumSchema<StrategyVariantEcewff> =
  s.enumOf<StrategyVariantEcewff>(StrategyVariantEcewff);
