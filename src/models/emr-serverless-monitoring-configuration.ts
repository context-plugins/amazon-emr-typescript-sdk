import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingConfigurationSchema,
  type CloudWatchLoggingConfiguration,
} from "./cloud-watch-logging-configuration.js";
import {
  emrServerlessS3MonitoringConfigurationSchema,
  type EmrServerlessS3MonitoringConfiguration,
} from "./emr-serverless-s3-monitoring-configuration.js";
import {
  managedPersistenceMonitoringConfigurationSchema,
  type ManagedPersistenceMonitoringConfiguration,
} from "./managed-persistence-monitoring-configuration.js";
import {
  prometheusMonitoringConfigurationSchema,
  type PrometheusMonitoringConfiguration,
} from "./prometheus-monitoring-configuration.js";

export type EmrServerlessMonitoringConfiguration = {
  s3MonitoringConfiguration?: EmrServerlessS3MonitoringConfiguration;
  managedPersistenceMonitoringConfiguration?: ManagedPersistenceMonitoringConfiguration;
  cloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  prometheusMonitoringConfiguration?: PrometheusMonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessMonitoringConfigurationSchema: Schema<EmrServerlessMonitoringConfiguration> =
  s.object<EmrServerlessMonitoringConfiguration>(
    {
      s3MonitoringConfiguration: s.optional(s.lazy(() => emrServerlessS3MonitoringConfigurationSchema)),
      managedPersistenceMonitoringConfiguration: s.optional(
        s.lazy(() => managedPersistenceMonitoringConfigurationSchema),
      ),
      cloudWatchLoggingConfiguration: s.optional(s.lazy(() => cloudWatchLoggingConfigurationSchema)),
      prometheusMonitoringConfiguration: s.optional(s.lazy(() => prometheusMonitoringConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
