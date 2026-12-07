import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityTypeUpdateStudioSessionMappingInputSchema,
  type IdentityTypeUpdateStudioSessionMappingInput,
} from "./identity-type-update-studio-session-mapping-input.js";

export type UpdateStudioSessionMappingInput = {
  /** The ID of the Amazon EMR Studio. */
  studioId: string;
  /**
   * The globally unique identifier (GUID) of the user or group. For more information, see UserId
   * and GroupId in the IAM Identity Center Identity Store API Reference. Either IdentityName or
   * IdentityId must be specified.
   */
  identityId?: string;
  /**
   * The name of the user or group to update. For more information, see UserName and DisplayName in
   * the IAM Identity Center Identity Store API Reference. Either IdentityName or IdentityId must be
   * specified.
   */
  identityName?: string;
  /** Specifies whether the identity to update is a user or a group. */
  identityType: IdentityTypeUpdateStudioSessionMappingInput;
  /**
   * The Amazon Resource Name (ARN) of the session policy to associate with the specified user or
   * group.
   */
  sessionPolicyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStudioSessionMappingInputSchema: Schema<UpdateStudioSessionMappingInput> =
  s.object<UpdateStudioSessionMappingInput>(
    {
      studioId: s.string(),
      identityId: s.optional(s.string()),
      identityName: s.optional(s.string()),
      identityType: identityTypeUpdateStudioSessionMappingInputSchema,
      sessionPolicyArn: s.string(),
      _keysMap: {
        studioId: "StudioId",
        identityId: "IdentityId",
        identityName: "IdentityName",
        identityType: "IdentityType",
        sessionPolicyArn: "SessionPolicyArn",
      },
    },
    { additionalProperties: s.json() },
  );
