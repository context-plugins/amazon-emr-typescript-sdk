import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateStartSessionOutputSchema, type StateStartSessionOutput } from "./state-start-session-output.js";

export type StartSessionOutput = {
  /** The output contains the ID of the session. */
  id: string;
  /** The ID of the cluster that the session was started on. */
  clusterId?: string;
  /** The output contains the ARN of the session. */
  arn?: string;
  /** The Amazon Web Services account ID that owns the session. */
  accountId?: string;
  /**
   * The state of the session at the time the request returned. When a session is first created, it
   * enters the SUBMITTED state.
   */
  state?: StateStartSessionOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionOutputSchema: Schema<StartSessionOutput> = s.object<StartSessionOutput>(
  {
    id: s.string(),
    clusterId: s.optional(s.string()),
    arn: s.optional(s.string()),
    accountId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateStartSessionOutputSchema)),
    _keysMap: {
      id: "Id",
      clusterId: "ClusterId",
      arn: "Arn",
      accountId: "AccountId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
