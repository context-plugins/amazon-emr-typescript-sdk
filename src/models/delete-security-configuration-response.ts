import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSecurityConfigurationResponse = {
  /** The ID of the deleted security configuration. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSecurityConfigurationResponseSchema: Schema<DeleteSecurityConfigurationResponse> =
  s.object<DeleteSecurityConfigurationResponse>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
