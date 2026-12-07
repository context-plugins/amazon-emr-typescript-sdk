import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { releaseLabelFilterSchema, type ReleaseLabelFilter } from "./release-label-filter.js";

export type ListReleaseLabelsInput = {
  filters?: ReleaseLabelFilter;
  /**
   * Specifies the next page of results. If NextToken is not specified, which is usually the case
   * for the first request of ListReleaseLabels, the first page of results are determined by other
   * filtering parameters or by the latest version. The ListReleaseLabels request fails if the
   * identity (Amazon Web Services account ID) and all filtering parameters are different from the
   * original request, or if the NextToken is expired or tampered with.
   */
  nextToken?: string;
  /**
   * Defines the maximum number of release labels to return in a single response. The default is
   * 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReleaseLabelsInputSchema: Schema<ListReleaseLabelsInput> = s.object<ListReleaseLabelsInput>(
  {
    filters: s.optional(s.lazy(() => releaseLabelFilterSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      filters: "Filters",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
