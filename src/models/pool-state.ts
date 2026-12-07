import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance state to transition to after the lifecycle actions are complete. */
export const PoolState = {
  Stopped: "Stopped",
  Running: "Running",
  Hibernated: "Hibernated",
} as const;
export type PoolState = (typeof PoolState)[keyof typeof PoolState] | (string & {});

export const poolStateSchema: EnumSchema<PoolState> = s.enumOf<PoolState>(PoolState);
