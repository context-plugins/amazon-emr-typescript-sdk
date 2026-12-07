import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeReleaseLabelInput = {
  /** The target release label to be described. */
  releaseLabel?: string;
  /** The pagination token. Reserved for future use. Currently set to null. */
  nextToken?: string;
  /** Reserved for future use. Currently set to null. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReleaseLabelInputSchema: Schema<DescribeReleaseLabelInput> =
  s.object<DescribeReleaseLabelInput>(
    {
      releaseLabel: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        releaseLabel: "ReleaseLabel",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
