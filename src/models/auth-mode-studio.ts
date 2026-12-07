import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the Amazon EMR Studio authenticates users with IAM or IAM Identity Center. */
export const AuthModeStudio = {
  Sso: "SSO",
  Iam: "IAM",
} as const;
export type AuthModeStudio = (typeof AuthModeStudio)[keyof typeof AuthModeStudio] | (string & {});

export const authModeStudioSchema: EnumSchema<AuthModeStudio> = s.enumOf<AuthModeStudio>(AuthModeStudio);
