import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityConfigurationResponse = {
  /** The ID of the security configuration. */
  id?: string;
  /** The name of the security configuration. */
  name?: string;
  /** The ARN (Amazon Resource Name) of the security configuration. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityConfigurationResponseSchema: Schema<CreateSecurityConfigurationResponse> =
  s.object<CreateSecurityConfigurationResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
