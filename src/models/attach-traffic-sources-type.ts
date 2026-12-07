import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";

export type AttachTrafficSourcesType = {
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

export const attachTrafficSourcesTypeSchema: Schema<AttachTrafficSourcesType> =
  s.object<AttachTrafficSourcesType>(
    {
      autoScalingGroupName: s.string(),
      trafficSources: s.array(s.lazy(() => trafficSourceIdentifierSchema)),
      skipZonalShiftValidation: s.optional(s.boolean()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        trafficSources: "TrafficSources",
        skipZonalShiftValidation: "SkipZonalShiftValidation",
      },
    },
    { additionalProperties: s.json() },
  );
