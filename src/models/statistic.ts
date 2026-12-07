import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic of the metric. */
export const Statistic = {
  Average: "Average",
  Minimum: "Minimum",
  Maximum: "Maximum",
  SampleCount: "SampleCount",
  Sum: "Sum",
} as const;
export type Statistic = (typeof Statistic)[keyof typeof Statistic] | (string & {});

export const statisticSchema: EnumSchema<Statistic> = s.enumOf<Statistic>(Statistic);
