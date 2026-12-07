import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSessionEndpointResponse = {
  /** The output contains the ID of the application. */
  applicationId: string;
  /** The output contains the ID of the session. */
  sessionId: string;
  /** The endpoint URL for connecting to the session. */
  endpoint: string;
  /**
   * The authentication token for connecting to the session endpoint. Call GetSessionEndpoint again
   * to obtain a new token before it expires.
   */
  authToken: string;
  /** The expiration time of the authentication token. */
  authTokenExpiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionEndpointResponseSchema: Schema<GetSessionEndpointResponse> =
  s.object<GetSessionEndpointResponse>(
    {
      applicationId: s.string(),
      sessionId: s.string(),
      endpoint: s.string(),
      authToken: s.string(),
      authTokenExpiresAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
