import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageConfigurationSchema, type ImageConfiguration } from "./image-configuration.js";

export type WorkerTypeSpecification = {
  imageConfiguration?: ImageConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerTypeSpecificationSchema: Schema<WorkerTypeSpecification> =
  s.object<WorkerTypeSpecification>(
    {
      imageConfiguration: s.optional(s.lazy(() => imageConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
