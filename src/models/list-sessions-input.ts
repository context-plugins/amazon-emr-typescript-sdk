import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionStateSchema, type SessionState } from "./session-state.js";

export type ListSessionsInput = {
  /** The ID of the cluster to list sessions for. */
  clusterId: string;
  /** An optional filter that limits the results to sessions in the specified states. */
  sessionStates?: SessionState[];
  /**
   * The pagination token returned by a previous ListSessions call. Use it to retrieve the next page
   * of results.
   */
  nextToken?: string;
  /** The maximum number of sessions to return in each page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsInputSchema: Schema<ListSessionsInput> = s.object<ListSessionsInput>(
  {
    clusterId: s.string(),
    sessionStates: s.optional(s.array(s.lazy(() => sessionStateSchema))),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      clusterId: "ClusterId",
      sessionStates: "SessionStates",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
