import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The profiler type for the persistent application user interface. */
export const ProfilerType = {
  Shs: "SHS",
  Tezui: "TEZUI",
  Yts: "YTS",
} as const;
export type ProfilerType = (typeof ProfilerType)[keyof typeof ProfilerType] | (string & {});

export const profilerTypeSchema: EnumSchema<ProfilerType> = s.enumOf<ProfilerType>(ProfilerType);
