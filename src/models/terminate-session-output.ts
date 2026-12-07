import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTerminateSessionOutputSchema,
  type StateTerminateSessionOutput,
} from "./state-terminate-session-output.js";

export type TerminateSessionOutput = {
  /** The ID of the cluster that the session belonged to. */
  clusterId: string;
  /** The ID of the terminated session. */
  sessionId: string;
  /** The state of the session after the terminate request has been accepted. */
  state: StateTerminateSessionOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateSessionOutputSchema: Schema<TerminateSessionOutput> = s.object<TerminateSessionOutput>(
  {
    clusterId: s.string(),
    sessionId: s.string(),
    state: stateTerminateSessionOutputSchema,
    _keysMap: {
      clusterId: "ClusterId",
      sessionId: "SessionId",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
