import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type Activity = {
  /** The ID of the activity. */
  activityId: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** A friendly, more verbose description of the activity. */
  description?: string;
  /** The reason the activity began. */
  cause: string;
  /** The start time of the activity. */
  startTime: Date;
  /** The end time of the activity. */
  endTime?: Date;
  /** The current status of the activity. */
  statusCode: StatusCode;
  /** A friendly, more verbose description of the activity status. */
  statusMessage?: string;
  /** A value between 0 and 100 that indicates the progress of the activity. */
  progress?: number;
  /** The details about the activity. */
  details?: string;
  /** The state of the Auto Scaling group, which is either InService or Deleted. */
  autoScalingGroupState?: string;
  /** The Amazon Resource Name (ARN) of the Auto Scaling group. */
  autoScalingGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activitySchema: Schema<Activity> = s.object<Activity>(
  {
    activityId: s.string(),
    autoScalingGroupName: s.string(),
    description: s.optional(s.string()),
    cause: s.string(),
    startTime: s.dateTime(),
    endTime: s.optional(s.dateTime()),
    statusCode: statusCodeSchema,
    statusMessage: s.optional(s.string()),
    progress: s.optional(s.int()),
    details: s.optional(s.string()),
    autoScalingGroupState: s.optional(s.string()),
    autoScalingGroupArn: s.optional(s.string()),
    _keysMap: {
      activityId: "ActivityId",
      autoScalingGroupName: "AutoScalingGroupName",
      description: "Description",
      cause: "Cause",
      startTime: "StartTime",
      endTime: "EndTime",
      statusCode: "StatusCode",
      statusMessage: "StatusMessage",
      progress: "Progress",
      details: "Details",
      autoScalingGroupState: "AutoScalingGroupState",
      autoScalingGroupArn: "AutoScalingGroupARN",
    },
  },
  { additionalProperties: s.json() },
);
