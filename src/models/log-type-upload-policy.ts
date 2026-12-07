import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LogTypeUploadPolicy = {
  EmrManaged: "emr-managed",
  OnCustomerS3Only: "on-customer-s3only",
  Disabled: "disabled",
} as const;
export type LogTypeUploadPolicy =
  | (typeof LogTypeUploadPolicy)[keyof typeof LogTypeUploadPolicy]
  | (string & {});

export const logTypeUploadPolicySchema: EnumSchema<LogTypeUploadPolicy> =
  s.enumOf<LogTypeUploadPolicy>(LogTypeUploadPolicy);
