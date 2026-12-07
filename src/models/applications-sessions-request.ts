import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sessionConfigurationOverridesSchema,
  type SessionConfigurationOverrides,
} from "./session-configuration-overrides.js";

export type ApplicationsSessionsRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request that completed successfully using the same client token, the server
   * returns the successful response without performing the operation again.
   */
  clientToken: string;
  /**
   * The execution role ARN for the session. Amazon EMR Serverless uses this role to access Amazon
   * Web Services resources on your behalf during session execution.
   */
  executionRoleArn: string;
  configurationOverrides?: SessionConfigurationOverrides;
  /** The tags to assign to the session. */
  tags?: Record<string, string>;
  /**
   * The idle timeout in minutes for the session. After the session remains idle for this duration,
   * Amazon EMR Serverless automatically terminates it.
   */
  idleTimeoutMinutes?: number;
  /** The optional name for the session. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsSessionsRequestSchema: Schema<ApplicationsSessionsRequest> =
  s.object<ApplicationsSessionsRequest>(
    {
      clientToken: s.string(),
      executionRoleArn: s.string(),
      configurationOverrides: s.optional(s.lazy(() => sessionConfigurationOverridesSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      idleTimeoutMinutes: s.optional(s.int()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
