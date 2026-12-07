import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateStudioInput = {
  /** The ID of the Amazon EMR Studio to update. */
  studioId: string;
  /** A descriptive name for the Amazon EMR Studio. */
  name?: string;
  /** A detailed description to assign to the Amazon EMR Studio. */
  description?: string;
  /**
   * A list of subnet IDs to associate with the Amazon EMR Studio. The list can include new subnet
   * IDs, but must also include all of the subnet IDs previously associated with the Studio. The
   * list order does not matter. A Studio can have a maximum of 5 subnets. The subnets must belong
   * to the same VPC as the Studio.
   */
  subnetIds?: string[];
  /** The Amazon S3 location to back up Workspaces and notebook files for the Amazon EMR Studio. */
  defaultS3Location?: string;
  /**
   * The KMS key identifier (ARN) used to encrypt Amazon EMR Studio workspace and notebook files
   * when backed up to Amazon S3.
   */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStudioInputSchema: Schema<UpdateStudioInput> = s.object<UpdateStudioInput>(
  {
    studioId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    defaultS3Location: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    _keysMap: {
      studioId: "StudioId",
      name: "Name",
      description: "Description",
      subnetIds: "SubnetIds",
      defaultS3Location: "DefaultS3Location",
      encryptionKeyArn: "EncryptionKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
