import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportedProductConfig = {
  /** The name of the product configuration. */
  name?: string;
  /** The list of user-supplied arguments. */
  args?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedProductConfigSchema: Schema<SupportedProductConfig> = s.object<SupportedProductConfig>(
  {
    name: s.optional(s.string()),
    args: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      args: "Args",
    },
  },
  { additionalProperties: s.json() },
);
