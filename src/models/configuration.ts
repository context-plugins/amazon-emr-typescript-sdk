import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Configuration = {
  /** The classification within a configuration. */
  classification?: string;
  /** A list of additional configurations to apply within a configuration object. */
  configurations?: Configuration[];
  /** A set of properties specified within a configuration classification. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationSchema: Schema<Configuration> = s.object<Configuration>(
  {
    classification: s.optional(s.string()),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    properties: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      classification: "Classification",
      configurations: "Configurations",
      properties: "Properties",
    },
  },
  { additionalProperties: s.json() },
);
