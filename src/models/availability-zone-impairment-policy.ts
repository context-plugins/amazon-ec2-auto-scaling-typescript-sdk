import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  impairedZoneHealthCheckBehaviorSchema,
  type ImpairedZoneHealthCheckBehavior,
} from "./impaired-zone-health-check-behavior.js";

export type AvailabilityZoneImpairmentPolicy = {
  /** If true, enable zonal shift for your Auto Scaling group. */
  zonalShiftEnabled?: boolean;
  /**
   * Specifies the health check behavior for the impaired Availability Zone in an active zonal
   * shift. If you select Replace unhealthy, instances that appear unhealthy will be replaced in all
   * Availability Zones. If you select Ignore unhealthy, instances will not be replaced in the
   * Availability Zone with the active zonal shift. For more information, see Auto Scaling group
   * zonal shift in the Amazon EC2 Auto Scaling User Guide.
   */
  impairedZoneHealthCheckBehavior?: ImpairedZoneHealthCheckBehavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneImpairmentPolicySchema: Schema<AvailabilityZoneImpairmentPolicy> =
  s.object<AvailabilityZoneImpairmentPolicy>(
    {
      zonalShiftEnabled: s.optional(s.boolean()),
      impairedZoneHealthCheckBehavior: s.optional(s.lazy(() => impairedZoneHealthCheckBehaviorSchema)),
      _keysMap: {
        zonalShiftEnabled: "ZonalShiftEnabled",
        impairedZoneHealthCheckBehavior: "ImpairedZoneHealthCheckBehavior",
      },
    },
    { additionalProperties: s.json() },
  );
