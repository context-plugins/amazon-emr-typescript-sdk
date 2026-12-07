import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmrContainersConfiguration = {
  /** The classification within a configuration. */
  classification: string;
  /** A set of properties specified within a configuration classification. */
  properties?: Record<string, string>;
  /** A list of additional configurations to apply within a configuration object. */
  configurations?: EmrContainersConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrContainersConfigurationSchema: Schema<EmrContainersConfiguration> =
  s.object<EmrContainersConfiguration>(
    {
      classification: s.string(),
      properties: s.optional(s.record(s.string(), s.string())),
      configurations: s.optional(s.array(s.lazy(() => emrContainersConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
