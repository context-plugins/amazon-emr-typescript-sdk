import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRange = {
  /** The smallest port number in a specified range of port numbers. */
  minRange: number;
  /** The smallest port number in a specified range of port numbers. */
  maxRange?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeSchema: Schema<PortRange> = s.object<PortRange>(
  {
    minRange: s.int(),
    maxRange: s.optional(s.int()),
    _keysMap: {
      minRange: "MinRange",
      maxRange: "MaxRange",
    },
  },
  { additionalProperties: s.json() },
);
