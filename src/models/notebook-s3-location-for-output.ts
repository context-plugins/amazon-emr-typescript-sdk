import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotebookS3LocationForOutput = {
  /** The Amazon S3 bucket that stores the notebook execution input. */
  bucket?: string;
  /** The key to the Amazon S3 location that stores the notebook execution input. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookS3LocationForOutputSchema: Schema<NotebookS3LocationForOutput> =
  s.object<NotebookS3LocationForOutput>(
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
