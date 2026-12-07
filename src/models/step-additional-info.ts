import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepAdditionalInfo = {
  /** The YARN application IDs associated with the step. */
  resourceManagerApplicationIds?: string[];
  /** The address of the YARN resource manager that processed the step. */
  resourceManager?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepAdditionalInfoSchema: Schema<StepAdditionalInfo> = s.object<StepAdditionalInfo>(
  {
    resourceManagerApplicationIds: s.optional(s.array(s.string())),
    resourceManager: s.optional(s.string()),
    _keysMap: {
      resourceManagerApplicationIds: "ResourceManagerApplicationIds",
      resourceManager: "ResourceManager",
    },
  },
  { additionalProperties: s.json() },
);
