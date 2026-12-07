import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetSessionEndpointOutput = {
  /** The Spark Connect endpoint URL to use in the PySpark client. */
  endpoint: string;
  /** A time-limited authentication token used to connect to the Spark Connect endpoint. */
  authToken?: string;
  /**
   * The time at which the authentication token expires. After this time, call GetSessionEndpoint
   * again to obtain a new token.
   */
  authTokenExpirationTime?: Date;
  /** Exactly one member is set. */
  credentials?: Credentials;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionEndpointOutputSchema: Schema<GetSessionEndpointOutput> =
  s.object<GetSessionEndpointOutput>(
    {
      endpoint: s.string(),
      authToken: s.optional(s.string()),
      authTokenExpirationTime: s.optional(s.dateTime()),
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      _keysMap: {
        endpoint: "Endpoint",
        authToken: "AuthToken",
        authTokenExpirationTime: "AuthTokenExpirationTime",
        credentials: "Credentials",
      },
    },
    { additionalProperties: s.json() },
  );
