import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyValue = {
  /** The unique identifier of a key-value pair. */
  key?: string;
  /** The value part of the identified key. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyValueSchema: Schema<KeyValue> = s.object<KeyValue>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
