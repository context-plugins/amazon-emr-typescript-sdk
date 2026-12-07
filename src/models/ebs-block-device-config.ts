import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeSpecificationSchema, type VolumeSpecification } from "./volume-specification.js";

export type EbsBlockDeviceConfig = {
  volumeSpecification: VolumeSpecification;
  /**
   * Number of EBS volumes with a specific volume configuration that are associated with every
   * instance in the instance group
   */
  volumesPerInstance?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsBlockDeviceConfigSchema: Schema<EbsBlockDeviceConfig> = s.object<EbsBlockDeviceConfig>(
  {
    volumeSpecification: volumeSpecificationSchema,
    volumesPerInstance: s.optional(s.int()),
    _keysMap: {
      volumeSpecification: "VolumeSpecification",
      volumesPerInstance: "VolumesPerInstance",
    },
  },
  { additionalProperties: s.json() },
);
