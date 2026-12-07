import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySchema, type Activity } from "./activity.js";

export type ActivityType = {
  activity?: Activity;
  /** The scaling activities related to terminating the instances from the Auto Scaling group. */
  activities?: Activity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activityTypeSchema: Schema<ActivityType> = s.object<ActivityType>(
  {
    activity: s.optional(s.lazy(() => activitySchema)),
    activities: s.optional(s.array(s.lazy(() => activitySchema))),
    _keysMap: {
      activity: "Activity",
      activities: "Activities",
    },
  },
  { additionalProperties: s.json() },
);
