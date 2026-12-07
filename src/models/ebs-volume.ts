import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsVolume = {
  /** The device name that is exposed to the instance, such as /dev/sdh. */
  device?: string;
  /** The volume identifier of the EBS volume. */
  volumeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeSchema: Schema<EbsVolume> = s.object<EbsVolume>(
  {
    device: s.optional(s.string()),
    volumeId: s.optional(s.string()),
    _keysMap: {
      device: "Device",
      volumeId: "VolumeId",
    },
  },
  { additionalProperties: s.json() },
);
