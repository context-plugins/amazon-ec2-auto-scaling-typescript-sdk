import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Alarm = {
  /** The name of the alarm. */
  alarmName?: string;
  /** The Amazon Resource Name (ARN) of the alarm. */
  alarmArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmSchema: Schema<Alarm> = s.object<Alarm>(
  {
    alarmName: s.optional(s.string()),
    alarmArn: s.optional(s.string()),
    _keysMap: {
      alarmName: "AlarmName",
      alarmArn: "AlarmARN",
    },
  },
  { additionalProperties: s.json() },
);
