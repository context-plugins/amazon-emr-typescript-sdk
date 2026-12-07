import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The persistent application user interface type associated with the presigned URL. */
export const PersistentAppUiType = {
  Shs: "SHS",
  Tez: "TEZ",
  Yts: "YTS",
} as const;
export type PersistentAppUiType =
  | (typeof PersistentAppUiType)[keyof typeof PersistentAppUiType]
  | (string & {});

export const persistentAppUiTypeSchema: EnumSchema<PersistentAppUiType> =
  s.enumOf<PersistentAppUiType>(PersistentAppUiType);
