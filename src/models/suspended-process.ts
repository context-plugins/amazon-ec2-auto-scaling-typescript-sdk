import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuspendedProcess = {
  /** The name of the suspended process. */
  processName?: string;
  /** The reason that the process was suspended. */
  suspensionReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suspendedProcessSchema: Schema<SuspendedProcess> = s.object<SuspendedProcess>(
  {
    processName: s.optional(s.string()),
    suspensionReason: s.optional(s.string()),
    _keysMap: {
      processName: "ProcessName",
      suspensionReason: "SuspensionReason",
    },
  },
  { additionalProperties: s.json() },
);
