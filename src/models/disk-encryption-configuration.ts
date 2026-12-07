import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskEncryptionConfiguration = {
  /**
   * Specifies the optional encryption context that will be used when encrypting the data. An
   * encryption context is a collection of non-secret key-value pairs that represent additional
   * authenticated data.
   */
  encryptionContext?: Record<string, string>;
  /** The KMS key ARN to encrypt local disks. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskEncryptionConfigurationSchema: Schema<DiskEncryptionConfiguration> =
  s.object<DiskEncryptionConfiguration>(
    {
      encryptionContext: s.optional(s.record(s.string(), s.string())),
      encryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
