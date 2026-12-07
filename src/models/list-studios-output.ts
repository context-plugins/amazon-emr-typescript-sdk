import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { studioSummarySchema, type StudioSummary } from "./studio-summary.js";

export type ListStudiosOutput = {
  /** The list of Studio summary objects. */
  studios?: StudioSummary[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStudiosOutputSchema: Schema<ListStudiosOutput> = s.object<ListStudiosOutput>(
  {
    studios: s.optional(s.array(s.lazy(() => studioSummarySchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      studios: "Studios",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
