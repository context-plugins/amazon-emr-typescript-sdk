import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageConfiguration = {
  /** The image URI. */
  imageUri: string;
  /**
   * The SHA256 digest of the image URI. This indicates which specific image the application is
   * configured for. The image digest doesn't exist until an application has started.
   */
  resolvedImageDigest?: string;
  /**
   * Boolean value indicating if the digest resolution is application level or workload level. If
   * true, a custom image URI is resolved at application start time and all workloads submitted will
   * use that image digest. If false, the custom image URI is resolved at the workload submission
   * time.
   */
  applicationLevelDigestResolution?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageConfigurationSchema: Schema<ImageConfiguration> = s.object<ImageConfiguration>(
  {
    imageUri: s.string(),
    resolvedImageDigest: s.optional(s.string()),
    applicationLevelDigestResolution: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
