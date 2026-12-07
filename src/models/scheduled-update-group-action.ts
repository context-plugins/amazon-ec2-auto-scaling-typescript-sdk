import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledUpdateGroupAction = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The name of the scheduled action. */
  scheduledActionName?: string;
  /** The Amazon Resource Name (ARN) of the scheduled action. */
  scheduledActionArn?: string;
  /** This property is no longer used. */
  time?: Date;
  /** The date and time in UTC for this action to start. For example, "2019-06-01T00:00:00Z". */
  startTime?: Date;
  /**
   * The date and time in UTC for the recurring schedule to end. For example,
   * "2019-06-01T00:00:00Z".
   */
  endTime?: Date;
  /**
   * The recurring schedule for the action, in Unix cron syntax format. When StartTime and EndTime
   * are specified with Recurrence, they form the boundaries of when the recurring action starts and
   * stops.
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
  /** The time zone for the cron expression. */
  timeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledUpdateGroupActionSchema: Schema<ScheduledUpdateGroupAction> =
  s.object<ScheduledUpdateGroupAction>(
    {
      autoScalingGroupName: s.optional(s.string()),
      scheduledActionName: s.optional(s.string()),
      scheduledActionArn: s.optional(s.string()),
      time: s.optional(s.dateTime()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      recurrence: s.optional(s.string()),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      desiredCapacity: s.optional(s.int()),
      timeZone: s.optional(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionName: "ScheduledActionName",
        scheduledActionArn: "ScheduledActionARN",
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
