import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The code indicating the reason for the change in status.USER_REQUEST indicates that the scaling
 * policy status was changed by a user. PROVISION_FAILURE indicates that the status change was
 * because the policy failed to provision. CLEANUP_FAILURE indicates an error.
 */
export const CodeAmazonEmrInstanceGroupApi = {
  UserRequest: "USER_REQUEST",
  ProvisionFailure: "PROVISION_FAILURE",
  CleanupFailure: "CLEANUP_FAILURE",
} as const;
export type CodeAmazonEmrInstanceGroupApi =
  | (typeof CodeAmazonEmrInstanceGroupApi)[keyof typeof CodeAmazonEmrInstanceGroupApi]
  | (string & {});

export const codeAmazonEmrInstanceGroupApiSchema: EnumSchema<CodeAmazonEmrInstanceGroupApi> =
  s.enumOf<CodeAmazonEmrInstanceGroupApi>(CodeAmazonEmrInstanceGroupApi);
