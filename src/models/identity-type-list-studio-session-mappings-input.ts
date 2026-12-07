import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to return session mappings for users or groups. If not specified, the results
 * include session mapping details for both users and groups.
 */
export const IdentityTypeListStudioSessionMappingsInput = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityTypeListStudioSessionMappingsInput =
  | (typeof IdentityTypeListStudioSessionMappingsInput)[keyof typeof IdentityTypeListStudioSessionMappingsInput]
  | (string & {});

export const identityTypeListStudioSessionMappingsInputSchema: EnumSchema<IdentityTypeListStudioSessionMappingsInput> =
  s.enumOf<IdentityTypeListStudioSessionMappingsInput>(IdentityTypeListStudioSessionMappingsInput);
