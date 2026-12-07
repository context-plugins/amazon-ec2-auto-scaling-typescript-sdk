import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processTypeSchema, type ProcessType } from "./process-type.js";

export type ProcessesType = {
  /** The names of the process types. */
  processes?: ProcessType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processesTypeSchema: Schema<ProcessesType> = s.object<ProcessesType>(
  {
    processes: s.optional(s.array(s.lazy(() => processTypeSchema))),
    _keysMap: {
      processes: "Processes",
    },
  },
  { additionalProperties: s.json() },
);
