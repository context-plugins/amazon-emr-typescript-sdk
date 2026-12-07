import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedPersistenceMonitoringConfiguration = {
  /**
   * Enables managed logging and defaults to true. If set to false, managed logging will be turned
   * off.
   */
  enabled?: boolean;
  /** The KMS key ARN to encrypt the logs stored in managed log persistence. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedPersistenceMonitoringConfigurationSchema: Schema<ManagedPersistenceMonitoringConfiguration> =
  s.object<ManagedPersistenceMonitoringConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      encryptionKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
