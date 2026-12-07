import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authModeStudioSchema, type AuthModeStudio } from "./auth-mode-studio.js";
import { idcUserAssignmentStudioSchema, type IdcUserAssignmentStudio } from "./idc-user-assignment-studio.js";
import { tagSchema, type Tag } from "./tag.js";

export type Studio = {
  /** The ID of the Amazon EMR Studio. */
  studioId?: string;
  /** The Amazon Resource Name (ARN) of the Amazon EMR Studio. */
  studioArn?: string;
  /** The name of the Amazon EMR Studio. */
  name?: string;
  /** The detailed description of the Amazon EMR Studio. */
  description?: string;
  /**
   * Specifies whether the Amazon EMR Studio authenticates users with IAM or IAM Identity Center.
   */
  authMode?: AuthModeStudio;
  /** The ID of the VPC associated with the Amazon EMR Studio. */
  vpcId?: string;
  /** The list of IDs of the subnets associated with the Amazon EMR Studio. */
  subnetIds?: string[];
  /** The name of the IAM role assumed by the Amazon EMR Studio. */
  serviceRole?: string;
  /**
   * The name of the IAM role assumed by users logged in to the Amazon EMR Studio. A Studio only
   * requires a UserRole when you use IAM authentication.
   */
  userRole?: string;
  /**
   * The ID of the Workspace security group associated with the Amazon EMR Studio. The Workspace
   * security group allows outbound network traffic to resources in the Engine security group and to
   * the internet.
   */
  workspaceSecurityGroupId?: string;
  /**
   * The ID of the Engine security group associated with the Amazon EMR Studio. The Engine security
   * group allows inbound network traffic from resources in the Workspace security group.
   */
  engineSecurityGroupId?: string;
  /** The unique access URL of the Amazon EMR Studio. */
  url?: string;
  /** The time the Amazon EMR Studio was created. */
  creationTime?: Date;
  /** The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files. */
  defaultS3Location?: string;
  /**
   * Your identity provider's authentication endpoint. Amazon EMR Studio redirects federated users
   * to this endpoint for authentication when logging in to a Studio with the Studio URL.
   */
  idpAuthUrl?: string;
  /** The name of your identity provider's RelayState parameter. */
  idpRelayStateParameterName?: string;
  /** A list of tags associated with the Amazon EMR Studio. */
  tags?: Tag[];
  /** The ARN of the IAM Identity Center instance the Studio application belongs to. */
  idcInstanceArn?: string;
  /**
   * Indicates whether the Studio has Trusted identity propagation enabled. The default value is
   * false.
   */
  trustedIdentityPropagationEnabled?: boolean;
  /**
   * Indicates whether the Studio has REQUIRED or OPTIONAL IAM Identity Center user assignment. If
   * the value is set to REQUIRED, users must be explicitly assigned to the Studio application to
   * access the Studio.
   */
  idcUserAssignment?: IdcUserAssignmentStudio;
  /**
   * The KMS key identifier (ARN) used to encrypt Amazon EMR Studio workspace and notebook files
   * when backed up to Amazon S3.
   */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const studioSchema: Schema<Studio> = s.object<Studio>(
  {
    studioId: s.optional(s.string()),
    studioArn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    authMode: s.optional(s.lazy(() => authModeStudioSchema)),
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    serviceRole: s.optional(s.string()),
    userRole: s.optional(s.string()),
    workspaceSecurityGroupId: s.optional(s.string()),
    engineSecurityGroupId: s.optional(s.string()),
    url: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    defaultS3Location: s.optional(s.string()),
    idpAuthUrl: s.optional(s.string()),
    idpRelayStateParameterName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    idcInstanceArn: s.optional(s.string()),
    trustedIdentityPropagationEnabled: s.optional(s.boolean()),
    idcUserAssignment: s.optional(s.lazy(() => idcUserAssignmentStudioSchema)),
    encryptionKeyArn: s.optional(s.string()),
    _keysMap: {
      studioId: "StudioId",
      studioArn: "StudioArn",
      name: "Name",
      description: "Description",
      authMode: "AuthMode",
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
      serviceRole: "ServiceRole",
      userRole: "UserRole",
      workspaceSecurityGroupId: "WorkspaceSecurityGroupId",
      engineSecurityGroupId: "EngineSecurityGroupId",
      url: "Url",
      creationTime: "CreationTime",
      defaultS3Location: "DefaultS3Location",
      idpAuthUrl: "IdpAuthUrl",
      idpRelayStateParameterName: "IdpRelayStateParameterName",
      tags: "Tags",
      idcInstanceArn: "IdcInstanceArn",
      trustedIdentityPropagationEnabled: "TrustedIdentityPropagationEnabled",
      idcUserAssignment: "IdcUserAssignment",
      encryptionKeyArn: "EncryptionKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
