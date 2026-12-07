import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";
import {
  authorizationConfigurationSchema,
  type AuthorizationConfiguration,
} from "./authorization-configuration.js";

export type SecurityConfigurationData = {
  authorizationConfiguration?: AuthorizationConfiguration;
  authenticationConfiguration?: AuthenticationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigurationDataSchema: Schema<SecurityConfigurationData> =
  s.object<SecurityConfigurationData>(
    {
      authorizationConfiguration: s.optional(s.lazy(() => authorizationConfigurationSchema)),
      authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
