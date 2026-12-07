import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetTrackingMetricStatSchema,
  type TargetTrackingMetricStat,
} from "./target-tracking-metric-stat.js";

export type TargetTrackingMetricDataQuery = {
  /**
   * A short name that identifies the object's results in the response. This name must be unique
   * among all TargetTrackingMetricDataQuery objects specified for a single scaling policy. If you
   * are performing math expressions on this set of data, this name represents that data and can
   * serve as a variable in the mathematical expression. The valid characters are letters, numbers,
   * and underscores. The first character must be a lowercase letter.
   */
  id: string;
  /**
   * The math expression to perform on the returned data, if this object is performing a math
   * expression. This expression can use the Id of the other metrics to refer to those metrics, and
   * can also use the Id of other expressions to use the result of those expressions. Conditional:
   * Within each TargetTrackingMetricDataQuery object, you must specify either Expression or
   * MetricStat, but not both.
   */
  expression?: string;
  metricStat?: TargetTrackingMetricStat;
  /**
   * A human-readable label for this metric or expression. This is especially useful if this is a
   * math expression, so that you know what the value represents.
   */
  label?: string;
  /**
   * The period of the metric in seconds. The default value is 60. Accepted values are 10, 30, and
   * 60. For high resolution metric, set the value to less than 60. For more information, see Create
   * a target tracking policy using high-resolution metrics for faster response.
   */
  period?: number;
  /**
   * Indicates whether to return the timestamps and raw data values of this metric. If you use any
   * math expressions, specify true for this value for only the final math expression that the
   * metric specification is based on. You must specify false for ReturnData for all the other
   * metrics and expressions used in the metric specification. If you are only retrieving metrics
   * and not performing any math expressions, do not specify anything for ReturnData. This sets it
   * to its default (true).
   */
  returnData?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrackingMetricDataQuerySchema: Schema<TargetTrackingMetricDataQuery> =
  s.object<TargetTrackingMetricDataQuery>(
    {
      id: s.string(),
      expression: s.optional(s.string()),
      metricStat: s.optional(s.lazy(() => targetTrackingMetricStatSchema)),
      label: s.optional(s.string()),
      period: s.optional(s.int()),
      returnData: s.optional(s.boolean()),
      _keysMap: {
        id: "Id",
        expression: "Expression",
        metricStat: "MetricStat",
        label: "Label",
        period: "Period",
        returnData: "ReturnData",
      },
    },
    { additionalProperties: s.json() },
  );
