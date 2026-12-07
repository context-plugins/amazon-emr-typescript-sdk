import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the Studio has REQUIRED or OPTIONAL IAM Identity Center user assignment. If the
 * value is set to REQUIRED, users must be explicitly assigned to the Studio application to access
 * the Studio.
 */
export const IdcUserAssignmentStudio = {
  Required: "REQUIRED",
  Optional: "OPTIONAL",
} as const;
export type IdcUserAssignmentStudio =
  | (typeof IdcUserAssignmentStudio)[keyof typeof IdcUserAssignmentStudio]
  | (string & {});

export const idcUserAssignmentStudioSchema: EnumSchema<IdcUserAssignmentStudio> =
  s.enumOf<IdcUserAssignmentStudio>(IdcUserAssignmentStudio);
