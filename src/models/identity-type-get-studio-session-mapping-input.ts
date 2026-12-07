import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the identity to fetch is a user or a group. */
export const IdentityTypeGetStudioSessionMappingInput = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityTypeGetStudioSessionMappingInput =
  | (typeof IdentityTypeGetStudioSessionMappingInput)[keyof typeof IdentityTypeGetStudioSessionMappingInput]
  | (string & {});

export const identityTypeGetStudioSessionMappingInputSchema: EnumSchema<IdentityTypeGetStudioSessionMappingInput> =
  s.enumOf<IdentityTypeGetStudioSessionMappingInput>(IdentityTypeGetStudioSessionMappingInput);
