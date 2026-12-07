import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeSpecificationSchema, type VolumeSpecification } from "./volume-specification.js";

export type EbsBlockDevice = {
  volumeSpecification?: VolumeSpecification;
  /** The device name that is exposed to the instance, such as /dev/sdh. */
  device?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsBlockDeviceSchema: Schema<EbsBlockDevice> = s.object<EbsBlockDevice>(
  {
    volumeSpecification: s.optional(s.lazy(() => volumeSpecificationSchema)),
    device: s.optional(s.string()),
    _keysMap: {
      volumeSpecification: "VolumeSpecification",
      device: "Device",
    },
  },
  { additionalProperties: s.json() },
);
