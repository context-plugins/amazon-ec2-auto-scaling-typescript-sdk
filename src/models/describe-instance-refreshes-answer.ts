import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceRefreshSchema, type InstanceRefresh } from "./instance-refresh.js";

export type DescribeInstanceRefreshesAnswer = {
  /**
   * The instance refreshes for the specified group, sorted by creation timestamp in descending
   * order.
   */
  instanceRefreshes?: InstanceRefresh[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceRefreshesAnswerSchema: Schema<DescribeInstanceRefreshesAnswer> =
  s.object<DescribeInstanceRefreshesAnswer>(
    {
      instanceRefreshes: s.optional(s.array(s.lazy(() => instanceRefreshSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceRefreshes: "InstanceRefreshes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
