import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionManagedLoggingConfiguration = {
  /** Whether Amazon EMR-managed logging is enabled for the session. */
  enabled?: boolean;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the managed logs. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionManagedLoggingConfigurationSchema: Schema<SessionManagedLoggingConfiguration> =
  s.object<SessionManagedLoggingConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      encryptionKeyArn: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        encryptionKeyArn: "EncryptionKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
