import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityCenterConfiguration = {
  /** Specifies whether Identity Center is enabled for the security configuration. */
  enableIdentityCenter?: boolean;
  /** Specifies whether user assignment is required for the Identity Center application. */
  identityCenterApplicationAssignmentRequired?: boolean;
  /** The Amazon Resource Name (ARN) of the Identity Center instance. */
  identityCenterInstanceArn?: string;
  /** The Amazon Resource Name (ARN) of the Amazon EMR Identity Center application. */
  emrIdentityCenterApplicationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityCenterConfigurationSchema: Schema<IdentityCenterConfiguration> =
  s.object<IdentityCenterConfiguration>(
    {
      enableIdentityCenter: s.optional(s.boolean()),
      identityCenterApplicationAssignmentRequired: s.optional(s.boolean()),
      identityCenterInstanceArn: s.optional(s.string()),
      emrIdentityCenterApplicationArn: s.optional(s.string()),
      _keysMap: {
        identityCenterInstanceArn: "identityCenterInstanceARN",
        emrIdentityCenterApplicationArn: "emrIdentityCenterApplicationARN",
      },
    },
    { additionalProperties: s.json() },
  );
