import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityTypeSchema, type IdentityType } from "./identity-type.js";

export type CreateStudioSessionMappingInput = {
  /** The ID of the Amazon EMR Studio to which the user or group will be mapped. */
  studioId: string;
  /**
   * The globally unique identifier (GUID) of the user or group from the IAM Identity Center
   * Identity Store. For more information, see UserId and GroupId in the IAM Identity Center
   * Identity Store API Reference. Either IdentityName or IdentityId must be specified, but not
   * both.
   */
  identityId?: string;
  /**
   * The name of the user or group. For more information, see UserName and DisplayName in the IAM
   * Identity Center Identity Store API Reference. Either IdentityName or IdentityId must be
   * specified, but not both.
   */
  identityName?: string;
  /** Specifies whether the identity to map to the Amazon EMR Studio is a user or a group. */
  identityType: IdentityType;
  /**
   * The Amazon Resource Name (ARN) for the session policy that will be applied to the user or
   * group. You should specify the ARN for the session policy that you want to apply, not the ARN of
   * your user role. For more information, see Create an Amazon EMR Studio User Role with Session
   * Policies.
   */
  sessionPolicyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStudioSessionMappingInputSchema: Schema<CreateStudioSessionMappingInput> =
  s.object<CreateStudioSessionMappingInput>(
    {
      studioId: s.string(),
      identityId: s.optional(s.string()),
      identityName: s.optional(s.string()),
      identityType: identityTypeSchema,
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
