import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecycleHookSchema, type LifecycleHook } from "./lifecycle-hook.js";

export type DescribeLifecycleHooksAnswer = {
  /** The lifecycle hooks for the specified group. */
  lifecycleHooks?: LifecycleHook[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLifecycleHooksAnswerSchema: Schema<DescribeLifecycleHooksAnswer> =
  s.object<DescribeLifecycleHooksAnswer>(
    {
      lifecycleHooks: s.optional(s.array(s.lazy(() => lifecycleHookSchema))),
      _keysMap: {
        lifecycleHooks: "LifecycleHooks",
      },
    },
    { additionalProperties: s.json() },
  );
