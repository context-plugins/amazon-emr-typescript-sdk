import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group. */
export const IdentityTypeVariantWafdqc = {
  User: "USER",
  Group: "GROUP",
} as const;
export type IdentityTypeVariantWafdqc =
  | (typeof IdentityTypeVariantWafdqc)[keyof typeof IdentityTypeVariantWafdqc]
  | (string & {});

export const identityTypeVariantWafdqcSchema: EnumSchema<IdentityTypeVariantWafdqc> =
  s.enumOf<IdentityTypeVariantWafdqc>(IdentityTypeVariantWafdqc);
