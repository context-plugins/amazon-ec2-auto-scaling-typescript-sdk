import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";

export type ActionDetachTrafficSourcesRequest = {
  /** @default "DetachTrafficSources" */
  action?: "DetachTrafficSources";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The unique identifiers of one or more traffic sources. You can specify up to 10 traffic
   * sources.
   */
  trafficSources: TrafficSourceIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetachTrafficSourcesRequestSchema: Schema<ActionDetachTrafficSourcesRequest> =
  s.object<ActionDetachTrafficSourcesRequest>(
    {
      action: s.defaulted(s.literal("DetachTrafficSources"), "DetachTrafficSources"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      trafficSources: s.array(s.lazy(() => trafficSourceIdentifierSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        trafficSources: "TrafficSources",
      },
    },
    { additionalProperties: s.json() },
  );
