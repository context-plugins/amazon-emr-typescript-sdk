import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InteractiveConfiguration = {
  /**
   * Enables you to connect an application to Amazon EMR Studio to run interactive workloads in a
   * notebook.
   */
  studioEnabled?: boolean;
  /** Enables an Apache Livy endpoint that you can connect to and run interactive jobs. */
  livyEndpointEnabled?: boolean;
  /**
   * Enables interactive sessions on the application. When set to true, you can start interactive
   * sessions using the StartSession operation.
   */
  sessionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interactiveConfigurationSchema: Schema<InteractiveConfiguration> =
  s.object<InteractiveConfiguration>(
    {
      studioEnabled: s.optional(s.boolean()),
      livyEndpointEnabled: s.optional(s.boolean()),
      sessionEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
