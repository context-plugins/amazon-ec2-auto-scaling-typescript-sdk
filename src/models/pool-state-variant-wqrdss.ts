import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the instance state to transition to after the lifecycle actions are complete. Default is
 * Stopped.
 */
export const PoolStateVariantWqrdss = {
  Stopped: "Stopped",
  Running: "Running",
  Hibernated: "Hibernated",
} as const;
export type PoolStateVariantWqrdss =
  | (typeof PoolStateVariantWqrdss)[keyof typeof PoolStateVariantWqrdss]
  | (string & {});

export const poolStateVariantWqrdssSchema: EnumSchema<PoolStateVariantWqrdss> =
  s.enumOf<PoolStateVariantWqrdss>(PoolStateVariantWqrdss);
