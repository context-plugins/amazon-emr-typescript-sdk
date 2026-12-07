import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  diskEncryptionConfigurationSchema,
  type DiskEncryptionConfiguration,
} from "./disk-encryption-configuration.js";
import {
  emrServerlessConfigurationSchema,
  type EmrServerlessConfiguration,
} from "./emr-serverless-configuration.js";
import {
  emrServerlessMonitoringConfigurationSchema,
  type EmrServerlessMonitoringConfiguration,
} from "./emr-serverless-monitoring-configuration.js";

export type EmrServerlessConfigurationOverrides = {
  /** The override configurations for the application. */
  applicationConfiguration?: EmrServerlessConfiguration[];
  monitoringConfiguration?: EmrServerlessMonitoringConfiguration;
  diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessConfigurationOverridesSchema: Schema<EmrServerlessConfigurationOverrides> =
  s.object<EmrServerlessConfigurationOverrides>(
    {
      applicationConfiguration: s.optional(s.array(s.lazy(() => emrServerlessConfigurationSchema))),
      monitoringConfiguration: s.optional(s.lazy(() => emrServerlessMonitoringConfigurationSchema)),
      diskEncryptionConfiguration: s.optional(s.lazy(() => diskEncryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
