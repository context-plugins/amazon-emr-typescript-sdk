import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerLogRotationConfiguration = {
  /** The file size at which to rotate logs. Minimum of 2KB, Maximum of 2GB. */
  rotationSize: string;
  /** The number of files to keep in container after rotation. */
  maxFilesToKeep: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerLogRotationConfigurationSchema: Schema<ContainerLogRotationConfiguration> =
  s.object<ContainerLogRotationConfiguration>(
    {
      rotationSize: s.string(),
      maxFilesToKeep: s.int(),
    },
    { additionalProperties: s.json() },
  );
