import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityConfigurationOutput = {
  /** The name of the security configuration. */
  name: string;
  /** The date and time the security configuration was created. */
  creationDateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityConfigurationOutputSchema: Schema<CreateSecurityConfigurationOutput> =
  s.object<CreateSecurityConfigurationOutput>(
    {
      name: s.string(),
      creationDateTime: s.dateTime(),
      _keysMap: {
        name: "Name",
        creationDateTime: "CreationDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
