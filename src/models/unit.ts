import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit of measure associated with the CloudWatch metric being watched. The value specified for
 * Unit must correspond to the units specified in the CloudWatch metric.
 */
export const Unit = {
  None: "NONE",
  Seconds: "SECONDS",
  MicroSeconds: "MICRO_SECONDS",
  MilliSeconds: "MILLI_SECONDS",
  Bytes: "BYTES",
  KiloBytes: "KILO_BYTES",
  MegaBytes: "MEGA_BYTES",
  GigaBytes: "GIGA_BYTES",
  TeraBytes: "TERA_BYTES",
  Bits: "BITS",
  KiloBits: "KILO_BITS",
  MegaBits: "MEGA_BITS",
  GigaBits: "GIGA_BITS",
  TeraBits: "TERA_BITS",
  Percent: "PERCENT",
  Count: "COUNT",
  BytesPerSecond: "BYTES_PER_SECOND",
  KiloBytesPerSecond: "KILO_BYTES_PER_SECOND",
  MegaBytesPerSecond: "MEGA_BYTES_PER_SECOND",
  GigaBytesPerSecond: "GIGA_BYTES_PER_SECOND",
  TeraBytesPerSecond: "TERA_BYTES_PER_SECOND",
  BitsPerSecond: "BITS_PER_SECOND",
  KiloBitsPerSecond: "KILO_BITS_PER_SECOND",
  MegaBitsPerSecond: "MEGA_BITS_PER_SECOND",
  GigaBitsPerSecond: "GIGA_BITS_PER_SECOND",
  TeraBitsPerSecond: "TERA_BITS_PER_SECOND",
  CountPerSecond: "COUNT_PER_SECOND",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
