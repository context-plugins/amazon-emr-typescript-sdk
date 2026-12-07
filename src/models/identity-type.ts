import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the identity to map to the Amazon EMR Studio is a user or a group. */
export const IdentityType = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityType = (typeof IdentityType)[keyof typeof IdentityType] | (string & {});

export const identityTypeSchema: EnumSchema<IdentityType> = s.enumOf<IdentityType>(IdentityType);
