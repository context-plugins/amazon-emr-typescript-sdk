import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrContainersConfigurationSchema,
  type EmrContainersConfiguration,
} from "./emr-containers-configuration.js";
import {
  parametricMonitoringConfigurationSchema,
  type ParametricMonitoringConfiguration,
} from "./parametric-monitoring-configuration.js";

export type ParametricConfigurationOverrides = {
  /** The configurations for the application running by the job run. */
  applicationConfiguration?: EmrContainersConfiguration[];
  monitoringConfiguration?: ParametricMonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parametricConfigurationOverridesSchema: Schema<ParametricConfigurationOverrides> =
  s.object<ParametricConfigurationOverrides>(
    {
      applicationConfiguration: s.optional(s.array(s.lazy(() => emrContainersConfigurationSchema))),
      monitoringConfiguration: s.optional(s.lazy(() => parametricMonitoringConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
