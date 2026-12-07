import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerProviderSchema, type ContainerProvider } from "./container-provider.js";
import {
  securityConfigurationDataSchema,
  type SecurityConfigurationData,
} from "./security-configuration-data.js";

export type SecurityconfigurationsRequest = {
  /** The client idempotency token to use when creating the security configuration. */
  clientToken: string;
  /** The name of the security configuration. */
  name: string;
  containerProvider?: ContainerProvider;
  securityConfigurationData: SecurityConfigurationData;
  /** The tags to add to the security configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityconfigurationsRequestSchema: Schema<SecurityconfigurationsRequest> =
  s.object<SecurityconfigurationsRequest>(
    {
      clientToken: s.string(),
      name: s.string(),
      containerProvider: s.optional(s.lazy(() => containerProviderSchema)),
      securityConfigurationData: securityConfigurationDataSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
