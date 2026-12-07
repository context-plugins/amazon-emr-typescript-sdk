import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TerminateSessionResponse = {
  /** The output contains the application ID on which the session was terminated. */
  applicationId: string;
  /** The output contains the ID of the terminated session. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateSessionResponseSchema: Schema<TerminateSessionResponse> =
  s.object<TerminateSessionResponse>(
    {
      applicationId: s.string(),
      sessionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
