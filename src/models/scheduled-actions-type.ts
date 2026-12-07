import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledUpdateGroupActionSchema,
  type ScheduledUpdateGroupAction,
} from "./scheduled-update-group-action.js";

export type ScheduledActionsType = {
  /** The scheduled actions. */
  scheduledUpdateGroupActions?: ScheduledUpdateGroupAction[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledActionsTypeSchema: Schema<ScheduledActionsType> = s.object<ScheduledActionsType>(
  {
    scheduledUpdateGroupActions: s.optional(s.array(s.lazy(() => scheduledUpdateGroupActionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      scheduledUpdateGroupActions: "ScheduledUpdateGroupActions",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
