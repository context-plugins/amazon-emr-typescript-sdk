import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VolumeSpecification = {
  /** The volume type. Volume types supported are gp3, gp2, io1, st1, sc1, and standard. */
  volumeType: string;
  /** The number of I/O operations per second (IOPS) that the volume supports. */
  iops?: number;
  /**
   * The volume size, in gibibytes (GiB). This can be a number from 1 - 1024. If the volume type is
   * EBS-optimized, the minimum value is 10.
   */
  sizeInGb: number;
  /**
   * The throughput, in mebibyte per second (MiB/s). This optional parameter can be a number from
   * 125 - 1000 and is valid only for gp3 volumes.
   */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeSpecificationSchema: Schema<VolumeSpecification> = s.object<VolumeSpecification>(
  {
    volumeType: s.string(),
    iops: s.optional(s.int()),
    sizeInGb: s.int(),
    throughput: s.optional(s.int()),
    _keysMap: {
      volumeType: "VolumeType",
      iops: "Iops",
      sizeInGb: "SizeInGB",
      throughput: "Throughput",
    },
  },
  { additionalProperties: s.json() },
);
