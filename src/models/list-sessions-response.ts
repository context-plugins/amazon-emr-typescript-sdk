import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSummarySchema, type SessionSummary } from "./session-summary.js";

export type ListSessionsResponse = {
  /** The output lists information about the specified sessions. */
  sessions: SessionSummary[];
  /**
   * The output displays the token for the next set of session results. This is required for
   * pagination and is available as a response of the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsResponseSchema: Schema<ListSessionsResponse> = s.object<ListSessionsResponse>(
  {
    sessions: s.array(s.lazy(() => sessionSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
