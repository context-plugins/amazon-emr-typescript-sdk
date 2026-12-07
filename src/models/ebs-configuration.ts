import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsBlockDeviceConfigSchema, type EbsBlockDeviceConfig } from "./ebs-block-device-config.js";

export type EbsConfiguration = {
  /** An array of Amazon EBS volume specifications attached to a cluster instance. */
  ebsBlockDeviceConfigs?: EbsBlockDeviceConfig[];
  /**
   * Indicates whether an Amazon EBS volume is EBS-optimized. The default is false. You should
   * explicitly set this value to true to enable the Amazon EBS-optimized setting for an EC2
   * instance.
   */
  ebsOptimized?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsConfigurationSchema: Schema<EbsConfiguration> = s.object<EbsConfiguration>(
  {
    ebsBlockDeviceConfigs: s.optional(s.array(s.lazy(() => ebsBlockDeviceConfigSchema))),
    ebsOptimized: s.optional(s.boolean()),
    _keysMap: {
      ebsBlockDeviceConfigs: "EbsBlockDeviceConfigs",
      ebsOptimized: "EbsOptimized",
    },
  },
  { additionalProperties: s.json() },
);
