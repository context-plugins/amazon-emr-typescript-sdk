import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetClusterSessionCredentialsOutput = {
  /** Exactly one member is set. */
  credentials?: Credentials;
  /**
   * The time when the credentials that are returned by the GetClusterSessionCredentials API expire.
   */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClusterSessionCredentialsOutputSchema: Schema<GetClusterSessionCredentialsOutput> =
  s.object<GetClusterSessionCredentialsOutput>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      expiresAt: s.optional(s.dateTime()),
      _keysMap: {
        credentials: "Credentials",
        expiresAt: "ExpiresAt",
      },
    },
    { additionalProperties: s.json() },
  );
