import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VCpuCountRequest = {
  /** The minimum number of vCPUs. */
  min: number;
  /** The maximum number of vCPUs. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vCpuCountRequestSchema: Schema<VCpuCountRequest> = s.object<VCpuCountRequest>(
  {
    min: s.int(),
    max: s.optional(s.int()),
    _keysMap: {
      min: "Min",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
