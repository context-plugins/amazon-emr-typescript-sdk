import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPersistentAppUiPresignedUrlOutput = {
  /** Used to determine if the presigned URL is ready. */
  presignedUrlReady?: boolean;
  /** The returned presigned URL. */
  presignedUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPersistentAppUiPresignedUrlOutputSchema: Schema<GetPersistentAppUiPresignedUrlOutput> =
  s.object<GetPersistentAppUiPresignedUrlOutput>(
    {
      presignedUrlReady: s.optional(s.boolean()),
      presignedUrl: s.optional(s.string()),
      _keysMap: {
        presignedUrlReady: "PresignedURLReady",
        presignedUrl: "PresignedURL",
      },
    },
    { additionalProperties: s.json() },
  );
