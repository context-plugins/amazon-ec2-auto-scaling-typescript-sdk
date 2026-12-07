import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlarmSpecification = {
  /**
   * The names of one or more CloudWatch alarms to monitor for the instance refresh. You can specify
   * up to 10 alarms.
   */
  alarms?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmSpecificationSchema: Schema<AlarmSpecification> = s.object<AlarmSpecification>(
  {
    alarms: s.optional(s.array(s.string())),
    _keysMap: {
      alarms: "Alarms",
    },
  },
  { additionalProperties: s.json() },
);
