import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MaximumAllowedResources = {
  /** The maximum allowed CPU for an application. */
  cpu: string;
  /** The maximum allowed resources for an application. */
  memory: string;
  /** The maximum allowed disk for an application. */
  disk?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maximumAllowedResourcesSchema: Schema<MaximumAllowedResources> =
  s.object<MaximumAllowedResources>(
    {
      cpu: s.string(),
      memory: s.string(),
      disk: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
