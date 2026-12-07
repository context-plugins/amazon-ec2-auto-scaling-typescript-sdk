import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetInstanceHealthRequest = {
  /** @default "SetInstanceHealth" */
  action?: "SetInstanceHealth";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The ID of the instance. */
  instanceId: string;
  /**
   * The health status of the instance. Set to Healthy to have the instance remain in service. Set
   * to Unhealthy to have the instance be out of service. Amazon EC2 Auto Scaling terminates and
   * replaces the unhealthy instance.
   */
  healthStatus: string;
  /**
   * If the Auto Scaling group of the specified instance has a HealthCheckGracePeriod specified for
   * the group, by default, this call respects the grace period. Set this to False, to have the call
   * not respect the grace period associated with the group. For more information about the health
   * check grace period, see Set the health check grace period for an Auto Scaling group in the
   * Amazon EC2 Auto Scaling User Guide.
   */
  shouldRespectGracePeriod?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetInstanceHealthRequestSchema: Schema<ActionSetInstanceHealthRequest> =
  s.object<ActionSetInstanceHealthRequest>(
    {
      action: s.defaulted(s.literal("SetInstanceHealth"), "SetInstanceHealth"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceId: s.string(),
      healthStatus: s.string(),
      shouldRespectGracePeriod: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        healthStatus: "HealthStatus",
        shouldRespectGracePeriod: "ShouldRespectGracePeriod",
      },
    },
    { additionalProperties: s.json() },
  );
