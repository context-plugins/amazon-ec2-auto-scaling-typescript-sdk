import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryGiBPerVCpuRequest = {
  /** The memory minimum in GiB. */
  min?: number;
  /** The memory maximum in GiB. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryGiBPerVCpuRequestSchema: Schema<MemoryGiBPerVCpuRequest> =
  s.object<MemoryGiBPerVCpuRequest>(
    {
      min: s.optional(s.float64()),
      max: s.optional(s.float64()),
      _keysMap: {
        min: "Min",
        max: "Max",
      },
    },
    { additionalProperties: s.json() },
  );
