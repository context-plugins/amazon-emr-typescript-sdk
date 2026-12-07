import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { studioSchema, type Studio } from "./studio.js";

export type DescribeStudioOutput = {
  studio?: Studio;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStudioOutputSchema: Schema<DescribeStudioOutput> = s.object<DescribeStudioOutput>(
  {
    studio: s.optional(s.lazy(() => studioSchema)),
    _keysMap: {
      studio: "Studio",
    },
  },
  { additionalProperties: s.json() },
);
