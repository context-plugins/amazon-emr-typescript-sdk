import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonEmrInstanceGroupApiSchema,
  type CodeAmazonEmrInstanceGroupApi,
} from "./code-amazon-emr-instance-group-api.js";

export type AutoScalingPolicyStateChangeReason = {
  /**
   * The code indicating the reason for the change in status.USER_REQUEST indicates that the scaling
   * policy status was changed by a user. PROVISION_FAILURE indicates that the status change was
   * because the policy failed to provision. CLEANUP_FAILURE indicates an error.
   */
  code?: CodeAmazonEmrInstanceGroupApi;
  /** A friendly, more verbose message that accompanies an automatic scaling policy state change. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicyStateChangeReasonSchema: Schema<AutoScalingPolicyStateChangeReason> =
  s.object<AutoScalingPolicyStateChangeReason>(
    {
      code: s.optional(s.lazy(() => codeAmazonEmrInstanceGroupApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
