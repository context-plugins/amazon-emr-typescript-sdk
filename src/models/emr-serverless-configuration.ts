import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrServerlessConfiguration = {
  /** The classification within a configuration. */
  classification: string;
  /** A set of properties specified within a configuration classification. */
  properties?: Record<string, string>;
  /** A list of additional configurations to apply within a configuration object. */
  configurations?: EmrServerlessConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessConfigurationSchema: Schema<EmrServerlessConfiguration> =
  s.object<EmrServerlessConfiguration>(
    {
      classification: s.string(),
      properties: s.optional(s.record(s.string(), s.string())),
      configurations: s.optional(s.array(s.lazy(() => emrServerlessConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
