import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the Studio authenticates users using IAM or IAM Identity Center. */
export const AuthMode = {
  Sso: "SSO",
  Iam: "IAM",
} as const;
export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode] | (string & {});

export const authModeSchema: EnumSchema<AuthMode> = s.enumOf<AuthMode>(AuthMode);
