import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blockPublicAccessConfigurationSchema,
  type BlockPublicAccessConfiguration,
} from "./block-public-access-configuration.js";

export type PutBlockPublicAccessConfigurationInput = {
  blockPublicAccessConfiguration: BlockPublicAccessConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putBlockPublicAccessConfigurationInputSchema: Schema<PutBlockPublicAccessConfigurationInput> =
  s.object<PutBlockPublicAccessConfigurationInput>(
    {
      blockPublicAccessConfiguration: blockPublicAccessConfigurationSchema,
      _keysMap: {
        blockPublicAccessConfiguration: "BlockPublicAccessConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
