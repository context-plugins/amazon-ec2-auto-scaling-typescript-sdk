import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySchema, type Activity } from "./activity.js";

export type ActivitiesType = {
  /**
   * The scaling activities. Activities are sorted by start time. Activities still in progress are
   * described first.
   */
  activities: Activity[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activitiesTypeSchema: Schema<ActivitiesType> = s.object<ActivitiesType>(
  {
    activities: s.array(s.lazy(() => activitySchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      activities: "Activities",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
