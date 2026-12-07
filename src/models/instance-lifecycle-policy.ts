import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retentionTriggersSchema, type RetentionTriggers } from "./retention-triggers.js";

export type InstanceLifecyclePolicy = {
  retentionTriggers?: RetentionTriggers;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLifecyclePolicySchema: Schema<InstanceLifecyclePolicy> =
  s.object<InstanceLifecyclePolicy>(
    {
      retentionTriggers: s.optional(s.lazy(() => retentionTriggersSchema)),
      _keysMap: {
        retentionTriggers: "RetentionTriggers",
      },
    },
    { additionalProperties: s.json() },
  );
