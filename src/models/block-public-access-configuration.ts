import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type BlockPublicAccessConfiguration = {
  /**
   * Indicates whether Amazon EMR block public access is enabled (true) or disabled (false). By
   * default, the value is false for accounts that have created Amazon EMR clusters before July
   * 2019. For accounts created after this, the default is true.
   */
  blockPublicSecurityGroupRules: boolean;
  /**
   * Specifies ports and port ranges that are permitted to have security group rules that allow
   * inbound traffic from all public sources. For example, if Port 23 (Telnet) is specified for
   * PermittedPublicSecurityGroupRuleRanges, Amazon EMR allows cluster creation if a security group
   * associated with the cluster has a rule that allows inbound traffic on Port 23 from IPv4
   * 0.0.0.0/0 or IPv6 port ::/0 as the source. By default, Port 22, which is used for SSH access to
   * the cluster Amazon EC2 instances, is in the list of PermittedPublicSecurityGroupRuleRanges.
   */
  permittedPublicSecurityGroupRuleRanges?: PortRange[];
  /** The classification within a configuration. */
  classification?: string;
  /** A list of additional configurations to apply within a configuration object. */
  configurations?: Configuration[];
  /** A set of properties specified within a configuration classification. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockPublicAccessConfigurationSchema: Schema<BlockPublicAccessConfiguration> =
  s.object<BlockPublicAccessConfiguration>(
    {
      blockPublicSecurityGroupRules: s.boolean(),
      permittedPublicSecurityGroupRuleRanges: s.optional(s.array(s.lazy(() => portRangeSchema))),
      classification: s.optional(s.string()),
      configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
      properties: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        blockPublicSecurityGroupRules: "BlockPublicSecurityGroupRules",
        permittedPublicSecurityGroupRuleRanges: "PermittedPublicSecurityGroupRuleRanges",
        classification: "Classification",
        configurations: "Configurations",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
