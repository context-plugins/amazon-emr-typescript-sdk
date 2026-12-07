import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of reconfiguration requested. Valid values are MERGE and OVERWRITE. */
export const ReconfigurationType = {
  Overwrite: "OVERWRITE",
  Merge: "MERGE",
} as const;
export type ReconfigurationType =
  | (typeof ReconfigurationType)[keyof typeof ReconfigurationType]
  | (string & {});

export const reconfigurationTypeSchema: EnumSchema<ReconfigurationType> =
  s.enumOf<ReconfigurationType>(ReconfigurationType);
