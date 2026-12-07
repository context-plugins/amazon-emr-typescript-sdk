import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchMonitoringConfigurationSchema,
  type CloudWatchMonitoringConfiguration,
} from "./cloud-watch-monitoring-configuration.js";
import {
  containerLogRotationConfigurationSchema,
  type ContainerLogRotationConfiguration,
} from "./container-log-rotation-configuration.js";
import {
  emrContainersS3MonitoringConfigurationSchema,
  type EmrContainersS3MonitoringConfiguration,
} from "./emr-containers-s3-monitoring-configuration.js";
import { managedLogsSchema, type ManagedLogs } from "./managed-logs.js";
import { persistentAppUiSchema, type PersistentAppUi } from "./persistent-app-ui.js";

export type EmrContainersMonitoringConfiguration = {
  managedLogs?: ManagedLogs;
  /** Monitoring configurations for the persistent application UI. */
  persistentAppUi?: PersistentAppUi;
  cloudWatchMonitoringConfiguration?: CloudWatchMonitoringConfiguration;
  s3MonitoringConfiguration?: EmrContainersS3MonitoringConfiguration;
  containerLogRotationConfiguration?: ContainerLogRotationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrContainersMonitoringConfigurationSchema: Schema<EmrContainersMonitoringConfiguration> =
  s.object<EmrContainersMonitoringConfiguration>(
    {
      managedLogs: s.optional(s.lazy(() => managedLogsSchema)),
      persistentAppUi: s.optional(s.lazy(() => persistentAppUiSchema)),
      cloudWatchMonitoringConfiguration: s.optional(s.lazy(() => cloudWatchMonitoringConfigurationSchema)),
      s3MonitoringConfiguration: s.optional(s.lazy(() => emrContainersS3MonitoringConfigurationSchema)),
      containerLogRotationConfiguration: s.optional(s.lazy(() => containerLogRotationConfigurationSchema)),
      _keysMap: {
        persistentAppUi: "persistentAppUI",
      },
    },
    { additionalProperties: s.json() },
  );
