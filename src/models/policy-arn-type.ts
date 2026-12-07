import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmSchema, type Alarm } from "./alarm.js";

export type PolicyArnType = {
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn?: string;
  /** The CloudWatch alarms created for the target tracking scaling policy. */
  alarms?: Alarm[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyArnTypeSchema: Schema<PolicyArnType> = s.object<PolicyArnType>(
  {
    policyArn: s.optional(s.string()),
    alarms: s.optional(s.array(s.lazy(() => alarmSchema))),
    _keysMap: {
      policyArn: "PolicyARN",
      alarms: "Alarms",
    },
  },
  { additionalProperties: s.json() },
);
