import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessS3MonitoringConfiguration = {
  /** The Amazon S3 destination URI for log publishing. */
  logUri?: string;
  /** The KMS key ARN to encrypt the logs published to the given Amazon S3 destination. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessS3MonitoringConfigurationSchema: Schema<EmrServerlessS3MonitoringConfiguration> =
  s.object<EmrServerlessS3MonitoringConfiguration>(
    {
      logUri: s.optional(s.string()),
      encryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
