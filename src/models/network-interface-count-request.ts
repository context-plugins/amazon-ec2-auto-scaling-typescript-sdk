import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterfaceCountRequest = {
  /** The minimum number of network interfaces. */
  min?: number;
  /** The maximum number of network interfaces. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceCountRequestSchema: Schema<NetworkInterfaceCountRequest> =
  s.object<NetworkInterfaceCountRequest>(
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
