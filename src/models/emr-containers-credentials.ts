import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EmrContainersCredentials = {
  /** The actual session token being returned. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrContainersCredentialsSchema: Schema<EmrContainersCredentials> =
  s.object<EmrContainersCredentials>(
    {
      token: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
