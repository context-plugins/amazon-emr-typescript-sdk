import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTypeUploadPolicySchema, type LogTypeUploadPolicy } from "./log-type-upload-policy.js";

export type S3LoggingConfiguration = {
  /**
   * A map that specifies the upload policy for each log type. The key is the log type, and the
   * value is the upload policy. Valid log types: system-logs: EMR Daemon logs. application-logs:
   * Framework logs from Hadoop, Spark, Hive and other applications running on the cluster.
   * persistent-ui-logs: Logs required for persistent application UIs such as Spark History Server
   * and Tez UI. Valid upload policies: emr-managed: Standard behavior. Logs are uploaded to S3
   * bucket as configured in your LogUri, with certain logs retained by the service for operational
   * support and troubleshooting purposes. on-customer
   */
  logTypeUploadPolicy?: Record<string, LogTypeUploadPolicy>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LoggingConfigurationSchema: Schema<S3LoggingConfiguration> = s.object<S3LoggingConfiguration>(
  {
    logTypeUploadPolicy: s.optional(
      s.record(
        s.string(),
        s.lazy(() => logTypeUploadPolicySchema),
      ),
    ),
    _keysMap: {
      logTypeUploadPolicy: "LogTypeUploadPolicy",
    },
  },
  { additionalProperties: s.json() },
);
