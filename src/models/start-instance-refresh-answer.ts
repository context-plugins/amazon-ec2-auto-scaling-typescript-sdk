import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartInstanceRefreshAnswer = {
  /** A unique ID for tracking the progress of the instance refresh. */
  instanceRefreshId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startInstanceRefreshAnswerSchema: Schema<StartInstanceRefreshAnswer> =
  s.object<StartInstanceRefreshAnswer>(
    {
      instanceRefreshId: s.optional(s.string()),
      _keysMap: {
        instanceRefreshId: "InstanceRefreshId",
      },
    },
    { additionalProperties: s.json() },
  );
