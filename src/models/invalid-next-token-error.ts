import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidNextTokenError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidNextTokenErrorSchema: Schema<InvalidNextTokenError> = s.object<InvalidNextTokenError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
