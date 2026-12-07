import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PersistentAppUiTypeList = {
  Shs: "SHS",
  Tez: "TEZ",
  Yts: "YTS",
} as const;
export type PersistentAppUiTypeList =
  | (typeof PersistentAppUiTypeList)[keyof typeof PersistentAppUiTypeList]
  | (string & {});

export const persistentAppUiTypeListSchema: EnumSchema<PersistentAppUiTypeList> =
  s.enumOf<PersistentAppUiTypeList>(PersistentAppUiTypeList);
