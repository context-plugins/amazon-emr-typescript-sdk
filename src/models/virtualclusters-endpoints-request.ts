import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationOverridesSchema, type ConfigurationOverrides } from "./configuration-overrides.js";

export type VirtualclustersEndpointsRequest = {
  /** The name of the managed endpoint. */
  name: string;
  /** The type of the managed endpoint. */
  type: string;
  /** The Amazon EMR release version. */
  releaseLabel: string;
  /** The ARN of the execution role. */
  executionRoleArn: string;
  /**
   * The certificate ARN provided by users for the managed endpoint. This field is under deprecation
   * and will be removed in future releases.
   */
  certificateArn?: string;
  configurationOverrides?: ConfigurationOverrides;
  /** The client idempotency token for this create call. */
  clientToken: string;
  /** The tags of the managed endpoint. */
  tags?: Record<string, string>;
  /** The number of idle minutes before the managed endpoint session times out. */
  sessionIdleTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualclustersEndpointsRequestSchema: Schema<VirtualclustersEndpointsRequest> =
  s.object<VirtualclustersEndpointsRequest>(
    {
      name: s.string(),
      type: s.string(),
      releaseLabel: s.string(),
      executionRoleArn: s.string(),
      certificateArn: s.optional(s.string()),
      configurationOverrides: s.optional(s.lazy(() => configurationOverridesSchema)),
      clientToken: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      sessionIdleTimeoutInMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
