import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InstanceGeneration = {
  Current: "current",
  Previous: "previous",
} as const;
export type InstanceGeneration = (typeof InstanceGeneration)[keyof typeof InstanceGeneration] | (string & {});

export const instanceGenerationSchema: EnumSchema<InstanceGeneration> =
  s.enumOf<InstanceGeneration>(InstanceGeneration);
