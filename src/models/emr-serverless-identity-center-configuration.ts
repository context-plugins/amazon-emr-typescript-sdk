import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessIdentityCenterConfiguration = {
  /** The ARN of the IAM Identity Center instance. */
  identityCenterInstanceArn?: string;
  /**
   * The ARN of the EMR Serverless created IAM Identity Center Application that provides
   * trusted-identity propagation.
   */
  identityCenterApplicationArn?: string;
  /**
   * Enables user background sessions for this application so Livy sessions can continue running
   * after users log out of their interactive notebook or their Identity Center sessions expire.
   */
  userBackgroundSessionsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessIdentityCenterConfigurationSchema: Schema<EmrServerlessIdentityCenterConfiguration> =
  s.object<EmrServerlessIdentityCenterConfiguration>(
    {
      identityCenterInstanceArn: s.optional(s.string()),
      identityCenterApplicationArn: s.optional(s.string()),
      userBackgroundSessionsEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
