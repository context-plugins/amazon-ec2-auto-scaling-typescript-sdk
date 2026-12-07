import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceMonitoring = {
  /** If true, detailed monitoring is enabled. Otherwise, basic monitoring is enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMonitoringSchema: Schema<InstanceMonitoring> = s.object<InstanceMonitoring>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
