import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the health check behavior for the impaired Availability Zone in an active zonal shift.
 * If you select Replace unhealthy, instances that appear unhealthy will be replaced in all
 * Availability Zones. If you select Ignore unhealthy, instances will not be replaced in the
 * Availability Zone with the active zonal shift. For more information, see Auto Scaling group zonal
 * shift in the Amazon EC2 Auto Scaling User Guide.
 */
export const ImpairedZoneHealthCheckBehavior = {
  ReplaceUnhealthy: "ReplaceUnhealthy",
  IgnoreUnhealthy: "IgnoreUnhealthy",
} as const;
export type ImpairedZoneHealthCheckBehavior =
  | (typeof ImpairedZoneHealthCheckBehavior)[keyof typeof ImpairedZoneHealthCheckBehavior]
  | (string & {});

export const impairedZoneHealthCheckBehaviorSchema: EnumSchema<ImpairedZoneHealthCheckBehavior> =
  s.enumOf<ImpairedZoneHealthCheckBehavior>(ImpairedZoneHealthCheckBehavior);
