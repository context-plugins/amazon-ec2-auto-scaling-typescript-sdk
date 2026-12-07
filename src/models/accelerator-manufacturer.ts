import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AcceleratorManufacturer = {
  Nvidia: "nvidia",
  Amd: "amd",
  AmazonWebServices: "amazon-web-services",
  Xilinx: "xilinx",
} as const;
export type AcceleratorManufacturer =
  | (typeof AcceleratorManufacturer)[keyof typeof AcceleratorManufacturer]
  | (string & {});

export const acceleratorManufacturerSchema: EnumSchema<AcceleratorManufacturer> =
  s.enumOf<AcceleratorManufacturer>(AcceleratorManufacturer);
