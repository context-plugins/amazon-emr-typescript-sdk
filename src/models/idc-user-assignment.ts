import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether IAM Identity Center user assignment is REQUIRED or OPTIONAL. If the value is
 * set to REQUIRED, users must be explicitly assigned to the Studio application to access the
 * Studio.
 */
export const IdcUserAssignment = {
  Required: "REQUIRED",
  Optional: "OPTIONAL",
} as const;
export type IdcUserAssignment = (typeof IdcUserAssignment)[keyof typeof IdcUserAssignment] | (string & {});

export const idcUserAssignmentSchema: EnumSchema<IdcUserAssignment> =
  s.enumOf<IdcUserAssignment>(IdcUserAssignment);
