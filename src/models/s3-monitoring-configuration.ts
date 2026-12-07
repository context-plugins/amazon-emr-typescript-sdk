import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3MonitoringConfiguration = {
  /** The Amazon S3 destination URI for log publishing. */
  logUri?: string;
  /** The KMS key ARN to encrypt the logs published to the given Amazon S3 destination. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3MonitoringConfigurationSchema: Schema<S3MonitoringConfiguration> =
  s.object<S3MonitoringConfiguration>(
    {
      logUri: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
      _keysMap: {
        logUri: "LogUri",
        encryptionKeyArn: "EncryptionKeyArn",
      },
    },
    { additionalProperties: s.json() },
  );
