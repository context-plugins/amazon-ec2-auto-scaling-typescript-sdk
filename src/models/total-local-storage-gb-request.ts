import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TotalLocalStorageGbRequest = {
  /** The storage minimum in GB. */
  min?: number;
  /** The storage maximum in GB. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const totalLocalStorageGbRequestSchema: Schema<TotalLocalStorageGbRequest> =
  s.object<TotalLocalStorageGbRequest>(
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
