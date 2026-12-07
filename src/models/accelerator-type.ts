import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AcceleratorType = {
  Gpu: "gpu",
  Fpga: "fpga",
  Inference: "inference",
} as const;
export type AcceleratorType = (typeof AcceleratorType)[keyof typeof AcceleratorType] | (string & {});

export const acceleratorTypeSchema: EnumSchema<AcceleratorType> = s.enumOf<AcceleratorType>(AcceleratorType);
