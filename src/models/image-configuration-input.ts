import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageConfigurationInput = {
  /**
   * The URI of an image in the Amazon ECR registry. This field is required when you create a new
   * application. If you leave this field blank in an update, Amazon EMR will remove the image
   * configuration.
   */
  imageUri?: string;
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

export const imageConfigurationInputSchema: Schema<ImageConfigurationInput> =
  s.object<ImageConfigurationInput>(
    {
      imageUri: s.optional(s.string()),
      applicationLevelDigestResolution: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
