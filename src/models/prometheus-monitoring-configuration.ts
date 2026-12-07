import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrometheusMonitoringConfiguration = {
  /**
   * The remote write URL in the Amazon Managed Service for Prometheus workspace to send metrics to.
   */
  remoteWriteUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prometheusMonitoringConfigurationSchema: Schema<PrometheusMonitoringConfiguration> =
  s.object<PrometheusMonitoringConfiguration>(
    {
      remoteWriteUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
