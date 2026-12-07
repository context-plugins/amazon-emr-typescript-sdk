import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authModeSchema, type AuthMode } from "./auth-mode.js";
import { idcUserAssignmentSchema, type IdcUserAssignment } from "./idc-user-assignment.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateStudioInput = {
  /** A descriptive name for the Amazon EMR Studio. */
  name: string;
  /** A detailed description of the Amazon EMR Studio. */
  description?: string;
  /** Specifies whether the Studio authenticates users using IAM or IAM Identity Center. */
  authMode: AuthMode;
  /** The ID of the Amazon Virtual Private Cloud (Amazon VPC) to associate with the Studio. */
  vpcId: string;
  /**
   * A list of subnet IDs to associate with the Amazon EMR Studio. A Studio can have a maximum of 5
   * subnets. The subnets must belong to the VPC specified by VpcId. Studio users can create a
   * Workspace in any of the specified subnets.
   */
  subnetIds: string[];
  /**
   * The IAM role that the Amazon EMR Studio assumes. The service role provides a way for Amazon EMR
   * Studio to interoperate with other Amazon Web Services services.
   */
  serviceRole: string;
  /**
   * The IAM user role that users and groups assume when logged in to an Amazon EMR Studio. Only
   * specify a UserRole when you use IAM Identity Center authentication. The permissions attached to
   * the UserRole can be scoped down for each user or group using session policies.
   */
  userRole?: string;
  /**
   * The ID of the Amazon EMR Studio Workspace security group. The Workspace security group allows
   * outbound network traffic to resources in the Engine security group, and it must be in the same
   * VPC specified by VpcId.
   */
  workspaceSecurityGroupId: string;
  /**
   * The ID of the Amazon EMR Studio Engine security group. The Engine security group allows inbound
   * network traffic from the Workspace security group, and it must be in the same VPC specified by
   * VpcId.
   */
  engineSecurityGroupId: string;
  /** The Amazon S3 location to back up Amazon EMR Studio Workspaces and notebook files. */
  defaultS3Location: string;
  /**
   * The authentication endpoint of your identity provider (IdP). Specify this value when you use
   * IAM authentication and want to let federated users log in to a Studio with the Studio URL and
   * credentials from your IdP. Amazon EMR Studio redirects users to this endpoint to enter
   * credentials.
   */
  idpAuthUrl?: string;
  /**
   * The name that your identity provider (IdP) uses for its RelayState parameter. For example,
   * RelayState or TargetSource. Specify this value when you use IAM authentication and want to let
   * federated users log in to a Studio using the Studio URL. The RelayState parameter differs by
   * IdP.
   */
  idpRelayStateParameterName?: string;
  /**
   * A list of tags to associate with the Amazon EMR Studio. Tags are user-defined key-value pairs
   * that consist of a required key string with a maximum of 128 characters, and an optional value
   * string with a maximum of 256 characters.
   */
  tags?: Tag[];
  /**
   * A Boolean indicating whether to enable Trusted identity propagation for the Studio. The default
   * value is false.
   */
  trustedIdentityPropagationEnabled?: boolean;
  /**
   * Specifies whether IAM Identity Center user assignment is REQUIRED or OPTIONAL. If the value is
   * set to REQUIRED, users must be explicitly assigned to the Studio application to access the
   * Studio.
   */
  idcUserAssignment?: IdcUserAssignment;
  /** The ARN of the IAM Identity Center instance to create the Studio application. */
  idcInstanceArn?: string;
  /**
   * The KMS key identifier (ARN) used to encrypt Amazon EMR Studio workspace and notebook files
   * when backed up to Amazon S3.
   */
  encryptionKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStudioInputSchema: Schema<CreateStudioInput> = s.object<CreateStudioInput>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    authMode: authModeSchema,
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    serviceRole: s.string(),
    userRole: s.optional(s.string()),
    workspaceSecurityGroupId: s.string(),
    engineSecurityGroupId: s.string(),
    defaultS3Location: s.string(),
    idpAuthUrl: s.optional(s.string()),
    idpRelayStateParameterName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    trustedIdentityPropagationEnabled: s.optional(s.boolean()),
    idcUserAssignment: s.optional(s.lazy(() => idcUserAssignmentSchema)),
    idcInstanceArn: s.optional(s.string()),
    encryptionKeyArn: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      authMode: "AuthMode",
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
      serviceRole: "ServiceRole",
      userRole: "UserRole",
      workspaceSecurityGroupId: "WorkspaceSecurityGroupId",
      engineSecurityGroupId: "EngineSecurityGroupId",
      defaultS3Location: "DefaultS3Location",
      idpAuthUrl: "IdpAuthUrl",
      idpRelayStateParameterName: "IdpRelayStateParameterName",
      tags: "Tags",
      trustedIdentityPropagationEnabled: "TrustedIdentityPropagationEnabled",
      idcUserAssignment: "IdcUserAssignment",
      idcInstanceArn: "IdcInstanceArn",
      encryptionKeyArn: "EncryptionKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
