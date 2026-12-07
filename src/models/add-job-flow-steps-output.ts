import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddJobFlowStepsOutput = {
  /** The identifiers of the list of steps added to the job flow. */
  stepIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addJobFlowStepsOutputSchema: Schema<AddJobFlowStepsOutput> = s.object<AddJobFlowStepsOutput>(
  {
    stepIds: s.optional(s.array(s.string())),
    _keysMap: {
      stepIds: "StepIds",
    },
  },
  { additionalProperties: s.json() },
);
