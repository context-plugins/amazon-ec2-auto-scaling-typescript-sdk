import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLifecycleHookTypesAnswer = {
  /** The lifecycle hook types. */
  lifecycleHookTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLifecycleHookTypesAnswerSchema: Schema<DescribeLifecycleHookTypesAnswer> =
  s.object<DescribeLifecycleHookTypesAnswer>(
    {
      lifecycleHookTypes: s.optional(s.array(s.string())),
      _keysMap: {
        lifecycleHookTypes: "LifecycleHookTypes",
      },
    },
    { additionalProperties: s.json() },
  );
