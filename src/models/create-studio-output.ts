import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStudioOutput = {
  /** The ID of the Amazon EMR Studio. */
  studioId?: string;
  /** The unique Studio access URL. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStudioOutputSchema: Schema<CreateStudioOutput> = s.object<CreateStudioOutput>(
  {
    studioId: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      studioId: "StudioId",
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
