import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CpuManufacturer = {
  Intel: "intel",
  Amd: "amd",
  AmazonWebServices: "amazon-web-services",
  Apple: "apple",
} as const;
export type CpuManufacturer = (typeof CpuManufacturer)[keyof typeof CpuManufacturer] | (string & {});

export const cpuManufacturerSchema: EnumSchema<CpuManufacturer> = s.enumOf<CpuManufacturer>(CpuManufacturer);
