import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AcceleratorName = {
  A100: "a100",
  V100: "v100",
  K80: "k80",
  T4: "t4",
  M60: "m60",
  RadeonProV520: "radeon-pro-v520",
  Vu9P: "vu9p",
} as const;
export type AcceleratorName = (typeof AcceleratorName)[keyof typeof AcceleratorName] | (string & {});

export const acceleratorNameSchema: EnumSchema<AcceleratorName> = s.enumOf<AcceleratorName>(AcceleratorName);
