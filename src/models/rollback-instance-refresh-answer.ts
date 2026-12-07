import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackInstanceRefreshAnswer = {
  /**
   * The instance refresh ID associated with the request. This is the unique ID assigned to the
   * instance refresh when it was started.
   */
  instanceRefreshId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackInstanceRefreshAnswerSchema: Schema<RollbackInstanceRefreshAnswer> =
  s.object<RollbackInstanceRefreshAnswer>(
    {
      instanceRefreshId: s.optional(s.string()),
      _keysMap: {
        instanceRefreshId: "InstanceRefreshId",
      },
    },
    { additionalProperties: s.json() },
  );
