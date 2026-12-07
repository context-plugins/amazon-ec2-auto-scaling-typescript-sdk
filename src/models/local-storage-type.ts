import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LocalStorageType = {
  Hdd: "hdd",
  Ssd: "ssd",
} as const;
export type LocalStorageType = (typeof LocalStorageType)[keyof typeof LocalStorageType] | (string & {});

export const localStorageTypeSchema: EnumSchema<LocalStorageType> =
  s.enumOf<LocalStorageType>(LocalStorageType);
