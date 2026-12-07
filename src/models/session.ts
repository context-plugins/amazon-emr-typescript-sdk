import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import {
  sessionMonitoringConfigurationSchema,
  type SessionMonitoringConfiguration,
} from "./session-monitoring-configuration.js";
import {
  stateAmazonEmrSessionApiSchema,
  type StateAmazonEmrSessionApi,
} from "./state-amazon-emr-session-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Session = {
  /** The ID of the session. */
  id: string;
  /** The ID of the cluster that the session belongs to. */
  clusterId: string;
  /** The name of the session, if one was provided at creation time. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the session. */
  arn: string;
  /**
   * The current state of the session. Valid values are SUBMITTED, STARTING, STARTED, IDLE, BUSY,
   * TERMINATING, TERMINATED, and FAILED.
   */
  state: StateAmazonEmrSessionApi;
  /** A human-readable message describing the most recent state change. */
  stateChangeReason?: string;
  /** The Amazon EMR release label of the cluster that the session is running on. */
  releaseLabel?: string;
  /**
   * The execution role ARN for the session. Amazon EMR uses this role to access Amazon Web Services
   * resources on your behalf during session execution.
   */
  executionRoleArn?: string;
  /** The Amazon Web Services account ID that owns the session. */
  accountId?: string;
  /** The date and time that the session was created. */
  createdAt?: Date;
  /** The date and time that the session was last updated. */
  updatedAt?: Date;
  /** The date and time that the session entered the STARTED state. */
  startedAt?: Date;
  /** The date and time that the session was terminated or failed. */
  endedAt?: Date;
  /** The date and time that the session last entered the IDLE state. */
  idleSince?: Date;
  /**
   * The configuration overrides for the session. Only runtime configuration overrides are
   * supported.
   */
  engineConfigurations?: Configuration[];
  monitoringConfiguration?: SessionMonitoringConfiguration;
  /**
   * The idle timeout, in minutes. If the session is idle for this duration, Amazon EMR
   * automatically terminates it.
   */
  sessionIdleTimeoutInMinutes?: number;
  /**
   * The Spark Connect server URL for the session. Use this URL with the Credentials returned by
   * GetSessionEndpoint to connect directly to the session over VPC peering.
   */
  serverUrl?: string;
  /** The tags associated with the session. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    id: s.string(),
    clusterId: s.string(),
    name: s.optional(s.string()),
    arn: s.string(),
    state: stateAmazonEmrSessionApiSchema,
    stateChangeReason: s.optional(s.string()),
    releaseLabel: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    idleSince: s.optional(s.dateTime()),
    engineConfigurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    monitoringConfiguration: s.optional(s.lazy(() => sessionMonitoringConfigurationSchema)),
    sessionIdleTimeoutInMinutes: s.optional(s.int()),
    serverUrl: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      id: "Id",
      clusterId: "ClusterId",
      name: "Name",
      arn: "Arn",
      state: "State",
      stateChangeReason: "StateChangeReason",
      releaseLabel: "ReleaseLabel",
      executionRoleArn: "ExecutionRoleArn",
      accountId: "AccountId",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      startedAt: "StartedAt",
      endedAt: "EndedAt",
      idleSince: "IdleSince",
      engineConfigurations: "EngineConfigurations",
      monitoringConfiguration: "MonitoringConfiguration",
      sessionIdleTimeoutInMinutes: "SessionIdleTimeoutInMinutes",
      serverUrl: "ServerUrl",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
