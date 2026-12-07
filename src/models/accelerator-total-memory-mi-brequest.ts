import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorTotalMemoryMiBRequest = {
  /** The memory minimum in MiB. */
  min?: number;
  /** The memory maximum in MiB. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorTotalMemoryMiBRequestSchema: Schema<AcceleratorTotalMemoryMiBRequest> =
  s.object<AcceleratorTotalMemoryMiBRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
      _keysMap: {
        min: "Min",
        max: "Max",
      },
    },
    { additionalProperties: s.json() },
  );
