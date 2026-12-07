import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";

export type ActionAttachTrafficSourcesRequest = {
  /** @default "AttachTrafficSources" */
  action?: "AttachTrafficSources";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The unique identifiers of one or more traffic sources. You can specify up to 10 traffic
   * sources.
   */
  trafficSources: TrafficSourceIdentifier[];
  /**
   * If you enable zonal shift with cross-zone disabled load balancers, capacity could become
   * imbalanced across Availability Zones. To skip the validation, specify true. For more
   * information, see Auto Scaling group zonal shift in the Amazon EC2 Auto Scaling User Guide.
   */
  skipZonalShiftValidation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachTrafficSourcesRequestSchema: Schema<ActionAttachTrafficSourcesRequest> =
  s.object<ActionAttachTrafficSourcesRequest>(
    {
      action: s.defaulted(s.literal("AttachTrafficSources"), "AttachTrafficSources"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      trafficSources: s.array(s.lazy(() => trafficSourceIdentifierSchema)),
      skipZonalShiftValidation: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        trafficSources: "TrafficSources",
        skipZonalShiftValidation: "SkipZonalShiftValidation",
      },
    },
    { additionalProperties: s.json() },
  );
