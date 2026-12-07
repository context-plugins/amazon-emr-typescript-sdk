import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityCenterConfigurationInput = {
  /** The ARN of the IAM Identity Center instance. */
  identityCenterInstanceArn?: string;
  /**
   * Enables user background sessions for this application so Livy sessions can continue running
   * after users log out of their interactive notebook or their Identity Center sessions expire.
   */
  userBackgroundSessionsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterConfigurationInputSchema: Schema<IdentityCenterConfigurationInput> =
  s.object<IdentityCenterConfigurationInput>(
    {
      identityCenterInstanceArn: s.optional(s.string()),
      userBackgroundSessionsEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
