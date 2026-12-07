import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrContainersS3MonitoringConfiguration = {
  /** Amazon S3 destination URI for log publishing. */
  logUri: string;
  /** The Amazon Resource Name (ARN) of the encryption key for logs. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrContainersS3MonitoringConfigurationSchema: Schema<EmrContainersS3MonitoringConfiguration> =
  s.object<EmrContainersS3MonitoringConfiguration>(
    {
      logUri: s.string(),
      encryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
