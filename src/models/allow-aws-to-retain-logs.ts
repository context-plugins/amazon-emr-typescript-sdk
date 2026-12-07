import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Determines whether Amazon Web Services can retain logs. */
export const AllowAwsToRetainLogs = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AllowAwsToRetainLogs =
  | (typeof AllowAwsToRetainLogs)[keyof typeof AllowAwsToRetainLogs]
  | (string & {});

export const allowAwsToRetainLogsSchema: EnumSchema<AllowAwsToRetainLogs> =
  s.enumOf<AllowAwsToRetainLogs>(AllowAwsToRetainLogs);
