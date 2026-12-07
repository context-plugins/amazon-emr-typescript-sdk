import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the identity to update is a user or a group. */
export const IdentityTypeUpdateStudioSessionMappingInput = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityTypeUpdateStudioSessionMappingInput =
  | (typeof IdentityTypeUpdateStudioSessionMappingInput)[keyof typeof IdentityTypeUpdateStudioSessionMappingInput]
  | (string & {});

export const identityTypeUpdateStudioSessionMappingInputSchema: EnumSchema<IdentityTypeUpdateStudioSessionMappingInput> =
  s.enumOf<IdentityTypeUpdateStudioSessionMappingInput>(IdentityTypeUpdateStudioSessionMappingInput);
