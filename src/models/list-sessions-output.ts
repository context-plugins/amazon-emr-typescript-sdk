import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type ListSessionsOutput = {
  /** The sessions that match the request. */
  sessions?: Session[];
  /**
   * The pagination token to use in a subsequent ListSessions call to retrieve the next page of
   * results. This field is absent when there are no more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSessionsOutputSchema: Schema<ListSessionsOutput> = s.object<ListSessionsOutput>(
  {
    sessions: s.optional(s.array(s.lazy(() => sessionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      sessions: "Sessions",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
