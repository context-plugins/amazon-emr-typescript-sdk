import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityTypeVariantWafdqcSchema,
  type IdentityTypeVariantWafdqc,
} from "./identity-type-variant-wafdqc.js";

export type SessionMappingDetail = {
  /** The ID of the Amazon EMR Studio. */
  studioId?: string;
  /** The globally unique identifier (GUID) of the user or group. */
  identityId?: string;
  /**
   * The name of the user or group. For more information, see UserName and DisplayName in the IAM
   * Identity Center Identity Store API Reference.
   */
  identityName?: string;
  /** Specifies whether the identity mapped to the Amazon EMR Studio is a user or a group. */
  identityType?: IdentityTypeVariantWafdqc;
  /** The Amazon Resource Name (ARN) of the session policy associated with the user or group. */
  sessionPolicyArn?: string;
  /** The time the session mapping was created. */
  creationTime?: Date;
  /** The time the session mapping was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionMappingDetailSchema: Schema<SessionMappingDetail> = s.object<SessionMappingDetail>(
  {
    studioId: s.optional(s.string()),
    identityId: s.optional(s.string()),
    identityName: s.optional(s.string()),
    identityType: s.optional(s.lazy(() => identityTypeVariantWafdqcSchema)),
    sessionPolicyArn: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    _keysMap: {
      studioId: "StudioId",
      identityId: "IdentityId",
      identityName: "IdentityName",
      identityType: "IdentityType",
      sessionPolicyArn: "SessionPolicyArn",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
    },
  },
  { additionalProperties: s.json() },
);
