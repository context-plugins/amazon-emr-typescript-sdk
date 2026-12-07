import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputNotebookS3LocationForOutput = {
  /** The Amazon S3 bucket that stores the notebook execution output. */
  bucket?: string;
  /** The key to the Amazon S3 location that stores the notebook execution output. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputNotebookS3LocationForOutputSchema: Schema<OutputNotebookS3LocationForOutput> =
  s.object<OutputNotebookS3LocationForOutput>(
    {
      bucket: s.optional(s.string()),
      key: s.optional(s.string()),
      _keysMap: {
        bucket: "Bucket",
        key: "Key",
      },
    },
    { additionalProperties: s.json() },
  );
