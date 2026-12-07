import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutScheduledUpdateGroupActionRequest = {
  /** @default "PutScheduledUpdateGroupAction" */
  action?: "PutScheduledUpdateGroupAction";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The name of this scaling action. */
  scheduledActionName: string;
  /** This property is no longer used. */
  time?: Date;
  /**
   * The date and time for this action to start, in YYYY-MM-DDThh:mm:ssZ format in UTC/GMT only and
   * in quotes (for example, "2021-06-01T00:00:00Z"). If you specify Recurrence and StartTime,
   * Amazon EC2 Auto Scaling performs the action at this time, and then performs the action based on
   * the specified recurrence.
   */
  startTime?: Date;
  /**
   * The date and time for the recurring schedule to end, in UTC. For example,
   * "2021-06-01T00:00:00Z".
   */
  endTime?: Date;
  /**
   * The recurring schedule for this action. This format consists of five fields separated by white
   * spaces: [Minute] [Hour] [Day_of_Month] [Month_of_Year] [Day_of_Week]. The value must be in
   * quotes (for example, "30 0 1 1,6,12 *"). For more information about this format, see Crontab.
   * When StartTime and EndTime are specified with Recurrence, they form the boundaries of when the
   * recurring action starts and stops. Cron expressions use Universal Coordinated Time (UTC) by
   * default.
   */
  recurrence?: string;
  /** The minimum size of the Auto Scaling group. */
  minSize?: number;
  /** The maximum size of the Auto Scaling group. */
  maxSize?: number;
  /**
   * The desired capacity is the initial capacity of the Auto Scaling group after the scheduled
   * action runs and the capacity it attempts to maintain. It can scale beyond this capacity if you
   * add more scaling conditions. You must specify at least one of the following properties:
   * MaxSize, MinSize, or DesiredCapacity.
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

export const actionPutScheduledUpdateGroupActionRequestSchema: Schema<ActionPutScheduledUpdateGroupActionRequest> =
  s.object<ActionPutScheduledUpdateGroupActionRequest>(
    {
      action: s.defaulted(s.literal("PutScheduledUpdateGroupAction"), "PutScheduledUpdateGroupAction"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      scheduledActionName: s.string(),
      time: s.optional(s.dateTime()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      recurrence: s.optional(s.string()),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      desiredCapacity: s.optional(s.int()),
      timeZone: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionName: "ScheduledActionName",
        time: "Time",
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
