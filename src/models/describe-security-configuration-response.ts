import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityConfigurationSchema, type SecurityConfiguration } from "./security-configuration.js";

export type DescribeSecurityConfigurationResponse = {
  securityConfiguration?: SecurityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityConfigurationResponseSchema: Schema<DescribeSecurityConfigurationResponse> =
  s.object<DescribeSecurityConfigurationResponse>(
    {
      securityConfiguration: s.optional(s.lazy(() => securityConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
