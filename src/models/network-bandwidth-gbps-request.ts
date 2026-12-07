import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkBandwidthGbpsRequest = {
  /** The minimum amount of network bandwidth, in gigabits per second (Gbps). */
  min?: number;
  /** The maximum amount of network bandwidth, in gigabits per second (Gbps). */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkBandwidthGbpsRequestSchema: Schema<NetworkBandwidthGbpsRequest> =
  s.object<NetworkBandwidthGbpsRequest>(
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
