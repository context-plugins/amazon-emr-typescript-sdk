import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigurationSchema, type SecurityConfiguration } from "./security-configuration.js";

export type ListSecurityConfigurationsResponse = {
  /** The list of returned security configurations. */
  securityConfigurations?: SecurityConfiguration[];
  /** The token for the next set of security configurations to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityConfigurationsResponseSchema: Schema<ListSecurityConfigurationsResponse> =
  s.object<ListSecurityConfigurationsResponse>(
    {
      securityConfigurations: s.optional(s.array(s.lazy(() => securityConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
