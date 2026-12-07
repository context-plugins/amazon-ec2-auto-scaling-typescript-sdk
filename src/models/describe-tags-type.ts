import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeTagsType = {
  /**
   * One or more filters to scope the tags to return. The maximum number of filters per filter type
   * (for example, auto-scaling-group) is 1000.
   */
  filters?: Filter[];
  /**
   * Specifies whether to include tags for managed Auto Scaling groups in the response. When set to
   * true (default), the response includes tags for managed Auto Scaling groups.
   */
  includeManagedResources?: boolean;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to return with this call. The default value is 50 and the maximum
   * value is 100. A response can contain fewer items than the value specified by MaxRecords, even
   * when more items are available. To retrieve the additional items, use the NextToken value in a
   * subsequent call rather than relying on the number of items in the response.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsTypeSchema: Schema<DescribeTagsType> = s.object<DescribeTagsType>(
  {
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    includeManagedResources: s.optional(s.boolean()),
    nextToken: s.optional(s.string()),
    maxRecords: s.optional(s.int()),
    _keysMap: {
      filters: "Filters",
      includeManagedResources: "IncludeManagedResources",
      nextToken: "NextToken",
      maxRecords: "MaxRecords",
    },
  },
  { additionalProperties: s.json() },
);
