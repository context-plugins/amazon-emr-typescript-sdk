import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSecurityConfigurationInput = {
  /** The name of the security configuration. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityConfigurationInputSchema: Schema<DescribeSecurityConfigurationInput> =
  s.object<DescribeSecurityConfigurationInput>(
    {
      name: s.string(),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
