import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficSourceIdentifierSchema, type TrafficSourceIdentifier } from "./traffic-source-identifier.js";

export type DetachTrafficSourcesType = {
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

export const detachTrafficSourcesTypeSchema: Schema<DetachTrafficSourcesType> =
  s.object<DetachTrafficSourcesType>(
    {
      autoScalingGroupName: s.string(),
      trafficSources: s.array(s.lazy(() => trafficSourceIdentifierSchema)),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        trafficSources: "TrafficSources",
      },
    },
    { additionalProperties: s.json() },
  );
