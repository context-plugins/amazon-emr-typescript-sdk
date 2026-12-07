import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionMappingSummarySchema, type SessionMappingSummary } from "./session-mapping-summary.js";

export type ListStudioSessionMappingsOutput = {
  /**
   * A list of session mapping summary objects. Each object includes session mapping details such as
   * creation time, identity type (user or group), and Amazon EMR Studio ID.
   */
  sessionMappings?: SessionMappingSummary[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStudioSessionMappingsOutputSchema: Schema<ListStudioSessionMappingsOutput> =
  s.object<ListStudioSessionMappingsOutput>(
    {
      sessionMappings: s.optional(s.array(s.lazy(() => sessionMappingSummarySchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        sessionMappings: "SessionMappings",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
