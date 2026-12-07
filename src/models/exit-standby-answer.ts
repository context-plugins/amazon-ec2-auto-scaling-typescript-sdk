import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySchema, type Activity } from "./activity.js";

export type ExitStandbyAnswer = {
  /** The activities related to moving instances out of Standby mode. */
  activities?: Activity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exitStandbyAnswerSchema: Schema<ExitStandbyAnswer> = s.object<ExitStandbyAnswer>(
  {
    activities: s.optional(s.array(s.lazy(() => activitySchema))),
    _keysMap: {
      activities: "Activities",
    },
  },
  { additionalProperties: s.json() },
);
