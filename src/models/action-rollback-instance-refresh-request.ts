import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRollbackInstanceRefreshRequest = {
  /** @default "RollbackInstanceRefresh" */
  action?: "RollbackInstanceRefresh";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRollbackInstanceRefreshRequestSchema: Schema<ActionRollbackInstanceRefreshRequest> =
  s.object<ActionRollbackInstanceRefreshRequest>(
    {
      action: s.defaulted(s.literal("RollbackInstanceRefresh"), "RollbackInstanceRefresh"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
