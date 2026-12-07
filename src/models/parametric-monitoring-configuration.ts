import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  parametricCloudWatchMonitoringConfigurationSchema,
  type ParametricCloudWatchMonitoringConfiguration,
} from "./parametric-cloud-watch-monitoring-configuration.js";
import {
  parametricS3MonitoringConfigurationSchema,
  type ParametricS3MonitoringConfiguration,
} from "./parametric-s3-monitoring-configuration.js";

export type ParametricMonitoringConfiguration = {
  /** Monitoring configurations for the persistent application UI. */
  persistentAppUi?: string;
  cloudWatchMonitoringConfiguration?: ParametricCloudWatchMonitoringConfiguration;
  s3MonitoringConfiguration?: ParametricS3MonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parametricMonitoringConfigurationSchema: Schema<ParametricMonitoringConfiguration> =
  s.object<ParametricMonitoringConfiguration>(
    {
      persistentAppUi: s.optional(s.string()),
      cloudWatchMonitoringConfiguration: s.optional(
        s.lazy(() => parametricCloudWatchMonitoringConfigurationSchema),
      ),
      s3MonitoringConfiguration: s.optional(s.lazy(() => parametricS3MonitoringConfigurationSchema)),
      _keysMap: {
        persistentAppUi: "persistentAppUI",
      },
    },
    { additionalProperties: s.json() },
  );
