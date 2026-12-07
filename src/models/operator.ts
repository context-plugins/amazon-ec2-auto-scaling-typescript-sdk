import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Operator = {
  /**
   * The service principal that is authorized to manage the Auto Scaling group. When an operator is
   * specified, only the designated operator service principal can make mutating changes to the Auto
   * Scaling group.
   */
  principal: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operatorSchema: Schema<Operator> = s.object<Operator>(
  {
    principal: s.string(),
    _keysMap: {
      principal: "Principal",
    },
  },
  { additionalProperties: s.json() },
);
