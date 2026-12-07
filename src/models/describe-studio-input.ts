import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStudioInput = {
  /** The Amazon EMR Studio ID. */
  studioId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStudioInputSchema: Schema<DescribeStudioInput> = s.object<DescribeStudioInput>(
  {
    studioId: s.string(),
    _keysMap: {
      studioId: "StudioId",
    },
  },
  { additionalProperties: s.json() },
);
