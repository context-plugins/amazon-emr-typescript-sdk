import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageConfigurationInputSchema, type ImageConfigurationInput } from "./image-configuration-input.js";

export type WorkerTypeSpecificationInput = {
  imageConfiguration?: ImageConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerTypeSpecificationInputSchema: Schema<WorkerTypeSpecificationInput> =
  s.object<WorkerTypeSpecificationInput>(
    {
      imageConfiguration: s.optional(s.lazy(() => imageConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
