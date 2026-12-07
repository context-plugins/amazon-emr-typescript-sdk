import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group. */
export const IdentityTypeDeleteStudioSessionMappingInput = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityTypeDeleteStudioSessionMappingInput =
  | (typeof IdentityTypeDeleteStudioSessionMappingInput)[keyof typeof IdentityTypeDeleteStudioSessionMappingInput]
  | (string & {});

export const identityTypeDeleteStudioSessionMappingInputSchema: EnumSchema<IdentityTypeDeleteStudioSessionMappingInput> =
  s.enumOf<IdentityTypeDeleteStudioSessionMappingInput>(IdentityTypeDeleteStudioSessionMappingInput);
