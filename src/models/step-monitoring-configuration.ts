import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3MonitoringConfigurationSchema,
  type S3MonitoringConfiguration,
} from "./s3-monitoring-configuration.js";

export type StepMonitoringConfiguration = {
  s3MonitoringConfiguration?: S3MonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepMonitoringConfigurationSchema: Schema<StepMonitoringConfiguration> =
  s.object<StepMonitoringConfiguration>(
    {
      s3MonitoringConfiguration: s.optional(s.lazy(() => s3MonitoringConfigurationSchema)),
      _keysMap: {
        s3MonitoringConfiguration: "S3MonitoringConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
