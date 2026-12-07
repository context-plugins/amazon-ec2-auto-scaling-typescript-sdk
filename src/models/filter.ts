import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /**
   * The name of the filter. The valid values for Name depend on which API operation you're using
   * with the filter. DescribeAutoScalingGroups Valid values for Name include the following: tag-key
   * - Accepts tag keys. The results only include information about the Auto Scaling groups
   * associated with these tag keys. tag-value - Accepts tag values. The results only include
   * information about the Auto Scaling groups associated with these tag values. tag: - Accepts the
   * key/value combination of the tag. Use the tag key in the filter name and the tag value as the
   * filter value. The results only include informa
   */
  name?: string;
  /**
   * One or more filter values. Filter values are case-sensitive. If you specify multiple values for
   * a filter, the values are automatically logically joined with an OR, and the request returns all
   * results that match any of the specified values. DescribeAutoScalingGroups example: Specify
   * "tag:environment" for the filter name and "production,development" for the filter values to
   * find Auto Scaling groups with the tag "environment=production" or "environment=development".
   * DescribeScalingActivities example: Specify "Status" for the filter name and "Successful,Failed"
   * for the filter values to find scalin
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
