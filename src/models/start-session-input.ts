import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  sessionMonitoringConfigurationSchema,
  type SessionMonitoringConfiguration,
} from "./session-monitoring-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type StartSessionInput = {
  /** An optional name for the session. */
  name?: string;
  /** The ID of the cluster on which to start the session. */
  clusterId: string;
  /**
   * The execution role ARN for the session. Amazon EMR uses this role to access Amazon Web Services
   * resources on your behalf during session execution.
   */
  executionRoleArn?: string;
  /**
   * The configuration overrides for the session. Only runtime configuration overrides are
   * supported.
   */
  engineConfigurations?: Configuration[];
  monitoringConfiguration?: SessionMonitoringConfiguration;
  /**
   * The idle timeout, in minutes. If the session is idle for this duration, Amazon EMR EC2
   * automatically terminates it.
   */
  sessionIdleTimeoutInMinutes?: number;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request that completed successfully using the same client request token, the
   * service returns the original response without performing the operation again.
   */
  clientRequestToken?: string;
  /** The tags to assign to the session. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionInputSchema: Schema<StartSessionInput> = s.object<StartSessionInput>(
  {
    name: s.optional(s.string()),
    clusterId: s.string(),
    executionRoleArn: s.optional(s.string()),
    engineConfigurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    monitoringConfiguration: s.optional(s.lazy(() => sessionMonitoringConfigurationSchema)),
    sessionIdleTimeoutInMinutes: s.optional(s.int()),
    clientRequestToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      clusterId: "ClusterId",
      executionRoleArn: "ExecutionRoleArn",
      engineConfigurations: "EngineConfigurations",
      monitoringConfiguration: "MonitoringConfiguration",
      sessionIdleTimeoutInMinutes: "SessionIdleTimeoutInMinutes",
      clientRequestToken: "ClientRequestToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
