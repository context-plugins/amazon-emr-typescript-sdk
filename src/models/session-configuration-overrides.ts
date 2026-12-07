import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrServerlessConfigurationSchema,
  type EmrServerlessConfiguration,
} from "./emr-serverless-configuration.js";

export type SessionConfigurationOverrides = {
  /**
   * The runtime configuration for the session. Contains Spark configuration properties specified at
   * session creation time.
   */
  runtimeConfiguration?: EmrServerlessConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionConfigurationOverridesSchema: Schema<SessionConfigurationOverrides> =
  s.object<SessionConfigurationOverrides>(
    {
      runtimeConfiguration: s.optional(s.array(s.lazy(() => emrServerlessConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
