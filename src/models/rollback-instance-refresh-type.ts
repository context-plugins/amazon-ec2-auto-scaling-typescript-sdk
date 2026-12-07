import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackInstanceRefreshType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackInstanceRefreshTypeSchema: Schema<RollbackInstanceRefreshType> =
  s.object<RollbackInstanceRefreshType>(
    {
      autoScalingGroupName: s.string(),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
