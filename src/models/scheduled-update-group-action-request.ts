import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledUpdateGroupActionRequest = {
  /** The name of the scaling action. */
  scheduledActionName: string;
  /**
   * The date and time for the action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and
   * in quotes (for example, "2019-06-01T00:00:00Z"). If you specify Recurrence and StartTime,
   * Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on
   * the specified recurrence. If you try to schedule the action in the past, Amazon EC2 Auto
   * Scaling returns an error message.
   */
  startTime?: Date;
  /** The date and time for the recurring schedule to end, in UTC. */
  endTime?: Date;
  /**
   * The recurring schedule for the action, in Unix cron syntax format. This format consists of five
   * fields separated by white spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week].
   * The value must be in quotes (for example, "30 0 1 1,6,12 *"). For more information about this
   * format, see Crontab. When StartTime and EndTime are specified with Recurrence, they form the
   * boundaries of when the recurring action starts and stops. Cron expressions use Universal
   * Coordinated Time (UTC) by default.
   */
  recurrence?: string;
  /** The minimum size of the Auto Scaling group. */
  minSize?: number;
  /** The maximum size of the Auto Scaling group. */
  maxSize?: number;
  /**
   * The desired capacity is the initial capacity of the Auto Scaling group after the scheduled
   * action runs and the capacity it attempts to maintain.
   */
  desiredCapacity?: number;
  /**
   * Specifies the time zone for a cron expression. If a time zone is not provided, UTC is used by
   * default. Valid values are the canonical names of the IANA time zones, derived from the IANA
   * Time Zone Database (such as Etc/GMT+9 or Pacific/Tahiti). For more information, see
   * https://en.wikipedia.org/wiki/List_of_tz_database_time_zones.
   */
  timeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledUpdateGroupActionRequestSchema: Schema<ScheduledUpdateGroupActionRequest> =
  s.object<ScheduledUpdateGroupActionRequest>(
    {
      scheduledActionName: s.string(),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      recurrence: s.optional(s.string()),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      desiredCapacity: s.optional(s.int()),
      timeZone: s.optional(s.string()),
      _keysMap: {
        scheduledActionName: "ScheduledActionName",
        startTime: "StartTime",
        endTime: "EndTime",
        recurrence: "Recurrence",
        minSize: "MinSize",
        maxSize: "MaxSize",
        desiredCapacity: "DesiredCapacity",
        timeZone: "TimeZone",
      },
    },
    { additionalProperties: s.json() },
  );
