import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether bare metal instance types are included, excluded, or required. Default:
 * excluded
 */
export const BareMetal = {
  Included: "included",
  Excluded: "excluded",
  Required: "required",
} as const;
export type BareMetal = (typeof BareMetal)[keyof typeof BareMetal] | (string & {});

export const bareMetalSchema: EnumSchema<BareMetal> = s.enumOf<BareMetal>(BareMetal);
