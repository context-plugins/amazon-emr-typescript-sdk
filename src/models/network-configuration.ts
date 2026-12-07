import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkConfiguration = {
  /** The array of subnet Ids for customer VPC connectivity. */
  subnetIds?: string[];
  /** The array of security group Ids for customer VPC connectivity. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkConfigurationSchema: Schema<NetworkConfiguration> = s.object<NetworkConfiguration>(
  {
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
