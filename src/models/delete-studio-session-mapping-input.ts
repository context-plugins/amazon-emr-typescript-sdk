import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityTypeDeleteStudioSessionMappingInputSchema,
  type IdentityTypeDeleteStudioSessionMappingInput,
} from "./identity-type-delete-studio-session-mapping-input.js";

export type DeleteStudioSessionMappingInput = {
  /** The ID of the Amazon EMR Studio. */
  studioId: string;
  /**
   * The globally unique identifier (GUID) of the user or group to remove from the Amazon EMR
   * Studio. For more information, see UserId and GroupId in the IAM Identity Center Identity Store
   * API Reference. Either IdentityName or IdentityId must be specified.
   */
  identityId?: string;
  /**
   * The name of the user name or group to remove from the Amazon EMR Studio. For more information,
   * see UserName and DisplayName in the IAM Identity Center Store API Reference. Either
   * IdentityName or IdentityId must be specified.
   */
  identityName?: string;
  /** Specifies whether the identity to delete from the Amazon EMR Studio is a user or a group. */
  identityType: IdentityTypeDeleteStudioSessionMappingInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStudioSessionMappingInputSchema: Schema<DeleteStudioSessionMappingInput> =
  s.object<DeleteStudioSessionMappingInput>(
    {
      studioId: s.string(),
      identityId: s.optional(s.string()),
      identityName: s.optional(s.string()),
      identityType: identityTypeDeleteStudioSessionMappingInputSchema,
      _keysMap: {
        studioId: "StudioId",
        identityId: "IdentityId",
        identityName: "IdentityName",
        identityType: "IdentityType",
      },
    },
    { additionalProperties: s.json() },
  );
