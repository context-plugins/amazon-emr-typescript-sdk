import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSecurityConfigurationOutput = {
  /** The name of the security configuration. */
  name?: string;
  /** The security configuration details in JSON format. */
  securityConfiguration?: string;
  /** The date and time the security configuration was created */
  creationDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityConfigurationOutputSchema: Schema<DescribeSecurityConfigurationOutput> =
  s.object<DescribeSecurityConfigurationOutput>(
    {
      name: s.optional(s.string()),
      securityConfiguration: s.optional(s.string()),
      creationDateTime: s.optional(s.dateTime()),
      _keysMap: {
        name: "Name",
        securityConfiguration: "SecurityConfiguration",
        creationDateTime: "CreationDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
