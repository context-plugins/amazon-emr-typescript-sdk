import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { resourceUtilizationSchema, type ResourceUtilization } from "./resource-utilization.js";
import {
  sessionConfigurationOverridesSchema,
  type SessionConfigurationOverrides,
} from "./session-configuration-overrides.js";
import {
  totalResourceUtilizationSchema,
  type TotalResourceUtilization,
} from "./total-resource-utilization.js";

export type EmrServerlessSession = {
  /** The ID of the application that the session belongs to. */
  applicationId: string;
  /** The ID of the session. */
  sessionId: string;
  /** The Amazon Resource Name (ARN) of the session. */
  arn: string;
  /** The optional name of the session. */
  name?: string;
  /** The state of the session. */
  state: string;
  /** Additional details about the current state of the session. */
  stateDetails: string;
  /** The Amazon EMR release label associated with the session. */
  releaseLabel: string;
  /** The Amazon Resource Name (ARN) of the execution role for the session. */
  executionRoleArn: string;
  /** The IAM principal that created the session. */
  createdBy: string;
  /** The date and time that the session was created. */
  createdAt: Date;
  /** The date and time that the session was last updated. */
  updatedAt: Date;
  /** The date and time that the session moved to a running state. */
  startedAt?: Date;
  /** The date and time that the session was terminated or failed. */
  endedAt?: Date;
  /** The date and time that the session became idle. */
  idleSince?: Date;
  configurationOverrides?: SessionConfigurationOverrides;
  networkConfiguration?: NetworkConfiguration;
  /**
   * The idle timeout in minutes for the session. After the session remains idle for this duration,
   * it is automatically terminated.
   */
  idleTimeoutMinutes?: number;
  /** The tags assigned to the session. */
  tags?: Record<string, string>;
  totalResourceUtilization?: TotalResourceUtilization;
  billedResourceUtilization?: ResourceUtilization;
  /** The total execution duration of the session in seconds. */
  totalExecutionDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessSessionSchema: Schema<EmrServerlessSession> = s.object<EmrServerlessSession>(
  {
    applicationId: s.string(),
    sessionId: s.string(),
    arn: s.string(),
    name: s.optional(s.string()),
    state: s.string(),
    stateDetails: s.string(),
    releaseLabel: s.string(),
    executionRoleArn: s.string(),
    createdBy: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    startedAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    idleSince: s.optional(s.dateTime()),
    configurationOverrides: s.optional(s.lazy(() => sessionConfigurationOverridesSchema)),
    networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
    idleTimeoutMinutes: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    totalResourceUtilization: s.optional(s.lazy(() => totalResourceUtilizationSchema)),
    billedResourceUtilization: s.optional(s.lazy(() => resourceUtilizationSchema)),
    totalExecutionDurationSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
