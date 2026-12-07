import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityConfigurationInput = {
  /** The name of the security configuration. */
  name: string;
  /**
   * The security configuration details in JSON format. For JSON parameters and examples, see Use
   * Security Configurations to Set Up Cluster Security in the Amazon EMR Management Guide.
   */
  securityConfiguration: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityConfigurationInputSchema: Schema<CreateSecurityConfigurationInput> =
  s.object<CreateSecurityConfigurationInput>(
    {
      name: s.string(),
      securityConfiguration: s.string(),
      _keysMap: {
        name: "Name",
        securityConfiguration: "SecurityConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
