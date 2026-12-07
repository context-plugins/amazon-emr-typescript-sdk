import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrContainersConfigurationSchema,
  type EmrContainersConfiguration,
} from "./emr-containers-configuration.js";
import {
  emrContainersMonitoringConfigurationSchema,
  type EmrContainersMonitoringConfiguration,
} from "./emr-containers-monitoring-configuration.js";

export type ConfigurationOverrides = {
  /** The configurations for the application running by the job run. */
  applicationConfiguration?: EmrContainersConfiguration[];
  monitoringConfiguration?: EmrContainersMonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationOverridesSchema: Schema<ConfigurationOverrides> = s.object<ConfigurationOverrides>(
  {
    applicationConfiguration: s.optional(s.array(s.lazy(() => emrContainersConfigurationSchema))),
    monitoringConfiguration: s.optional(s.lazy(() => emrContainersMonitoringConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
