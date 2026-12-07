import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListReleaseLabelsOutput = {
  /** The returned release labels. */
  releaseLabels?: string[];
  /**
   * Used to paginate the next page of results if specified in the next ListReleaseLabels request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReleaseLabelsOutputSchema: Schema<ListReleaseLabelsOutput> =
  s.object<ListReleaseLabelsOutput>(
    {
      releaseLabels: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        releaseLabels: "ReleaseLabels",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
