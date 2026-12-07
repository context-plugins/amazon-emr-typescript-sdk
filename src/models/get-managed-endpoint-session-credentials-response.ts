import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrContainersCredentialsSchema,
  type EmrContainersCredentials,
} from "./emr-containers-credentials.js";

export type GetManagedEndpointSessionCredentialsResponse = {
  /** The identifier of the session token returned. */
  id?: string;
  /** Exactly one member is set. */
  credentials?: EmrContainersCredentials;
  /** Exactly one member is set. */
  endpointCredentials?: EmrContainersCredentials;
  /** The date and time when the session token will expire. */
  expiresAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getManagedEndpointSessionCredentialsResponseSchema: Schema<GetManagedEndpointSessionCredentialsResponse> =
  s.object<GetManagedEndpointSessionCredentialsResponse>(
    {
      id: s.optional(s.string()),
      credentials: s.optional(s.lazy(() => emrContainersCredentialsSchema)),
      endpointCredentials: s.optional(s.lazy(() => emrContainersCredentialsSchema)),
      expiresAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
