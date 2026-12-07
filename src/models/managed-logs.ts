import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowAwsToRetainLogsSchema, type AllowAwsToRetainLogs } from "./allow-aws-to-retain-logs.js";

export type ManagedLogs = {
  /** Determines whether Amazon Web Services can retain logs. */
  allowAwsToRetainLogs?: AllowAwsToRetainLogs;
  /** The Amazon resource name (ARN) of the encryption key for logs. */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedLogsSchema: Schema<ManagedLogs> = s.object<ManagedLogs>(
  {
    allowAwsToRetainLogs: s.optional(s.lazy(() => allowAwsToRetainLogsSchema)),
    encryptionKeyArn: s.optional(s.string()),
    _keysMap: {
      allowAwsToRetainLogs: "allowAWSToRetainLogs",
    },
  },
  { additionalProperties: s.json() },
);
