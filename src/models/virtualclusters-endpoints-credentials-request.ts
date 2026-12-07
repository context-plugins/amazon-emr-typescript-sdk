import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VirtualclustersEndpointsCredentialsRequest = {
  /** The IAM Execution Role ARN that will be used by the job run. */
  executionRoleArn: string;
  /**
   * Type of the token requested. Currently supported and default value of this field is “TOKEN.”
   */
  credentialType: string;
  /**
   * Duration in seconds for which the session token is valid. The default duration is 15 minutes
   * and the maximum is 12 hours.
   */
  durationInSeconds?: number;
  /** String identifier used to separate sections of the execution logs uploaded to S3. */
  logContext?: string;
  /** The client idempotency token of the job run request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualclustersEndpointsCredentialsRequestSchema: Schema<VirtualclustersEndpointsCredentialsRequest> =
  s.object<VirtualclustersEndpointsCredentialsRequest>(
    {
      executionRoleArn: s.string(),
      credentialType: s.string(),
      durationInSeconds: s.optional(s.int()),
      logContext: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
