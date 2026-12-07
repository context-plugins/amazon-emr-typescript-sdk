import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blockPublicAccessConfigurationMetadataSchema,
  type BlockPublicAccessConfigurationMetadata,
} from "./block-public-access-configuration-metadata.js";
import {
  blockPublicAccessConfigurationSchema,
  type BlockPublicAccessConfiguration,
} from "./block-public-access-configuration.js";

export type GetBlockPublicAccessConfigurationOutput = {
  blockPublicAccessConfiguration: BlockPublicAccessConfiguration;
  blockPublicAccessConfigurationMetadata: BlockPublicAccessConfigurationMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlockPublicAccessConfigurationOutputSchema: Schema<GetBlockPublicAccessConfigurationOutput> =
  s.object<GetBlockPublicAccessConfigurationOutput>(
    {
      blockPublicAccessConfiguration: blockPublicAccessConfigurationSchema,
      blockPublicAccessConfigurationMetadata: blockPublicAccessConfigurationMetadataSchema,
      _keysMap: {
        blockPublicAccessConfiguration: "BlockPublicAccessConfiguration",
        blockPublicAccessConfigurationMetadata: "BlockPublicAccessConfigurationMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
