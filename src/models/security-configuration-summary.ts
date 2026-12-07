import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityConfigurationSummary = {
  /** The name of the security configuration. */
  name?: string;
  /** The date and time the security configuration was created. */
  creationDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigurationSummarySchema: Schema<SecurityConfigurationSummary> =
  s.object<SecurityConfigurationSummary>(
    {
      name: s.optional(s.string()),
      creationDateTime: s.optional(s.dateTime()),
      _keysMap: {
        name: "Name",
        creationDateTime: "CreationDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
