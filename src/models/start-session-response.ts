import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSessionResponse = {
  /** The output contains the application ID on which the session was started. */
  applicationId: string;
  /** The output contains the ID of the session. */
  sessionId: string;
  /** The output contains the ARN of the session. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSessionResponseSchema: Schema<StartSessionResponse> = s.object<StartSessionResponse>(
  {
    applicationId: s.string(),
    sessionId: s.string(),
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
