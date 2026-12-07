import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySchema, type Activity } from "./activity.js";

export type EnterStandbyAnswer = {
  /** The activities related to moving instances into Standby mode. */
  activities?: Activity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enterStandbyAnswerSchema: Schema<EnterStandbyAnswer> = s.object<EnterStandbyAnswer>(
  {
    activities: s.optional(s.array(s.lazy(() => activitySchema))),
    _keysMap: {
      activities: "Activities",
    },
  },
  { additionalProperties: s.json() },
);
