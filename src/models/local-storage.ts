import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether instance types with instance store volumes are included, excluded, or required.
 * For more information, see Amazon EC2 instance store in the Amazon EC2 User Guide. Default:
 * included
 */
export const LocalStorage = {
  Included: "included",
  Excluded: "excluded",
  Required: "required",
} as const;
export type LocalStorage = (typeof LocalStorage)[keyof typeof LocalStorage] | (string & {});

export const localStorageSchema: EnumSchema<LocalStorage> = s.enumOf<LocalStorage>(LocalStorage);
