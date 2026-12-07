import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockPublicAccessConfigurationMetadata = {
  /** The date and time that the configuration was created. */
  creationDateTime: Date;
  /** The Amazon Resource Name that created or last modified the configuration. */
  createdByArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockPublicAccessConfigurationMetadataSchema: Schema<BlockPublicAccessConfigurationMetadata> =
  s.object<BlockPublicAccessConfigurationMetadata>(
    {
      creationDateTime: s.dateTime(),
      createdByArn: s.string(),
      _keysMap: {
        creationDateTime: "CreationDateTime",
        createdByArn: "CreatedByArn",
      },
    },
    { additionalProperties: s.json() },
  );
