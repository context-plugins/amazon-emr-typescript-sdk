import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepStateSchema, type StepState } from "./step-state.js";

export type ListStepsInput = {
  /** The identifier of the cluster for which to list the steps. */
  clusterId: string;
  /** The filter to limit the step list based on certain states. */
  stepStates?: StepState[];
  /**
   * The filter to limit the step list based on the identifier of the steps. You can specify a
   * maximum of ten Step IDs. The character constraint applies to the overall length of the array.
   */
  stepIds?: string[];
  /**
   * The maximum number of steps that a single ListSteps action returns is 50. To return a longer
   * list of steps, use multiple ListSteps actions along with the Marker parameter, which is a
   * pagination token that indicates the next set of results to retrieve.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStepsInputSchema: Schema<ListStepsInput> = s.object<ListStepsInput>(
  {
    clusterId: s.string(),
    stepStates: s.optional(s.array(s.lazy(() => stepStateSchema))),
    stepIds: s.optional(s.array(s.string())),
    marker: s.optional(s.string()),
    _keysMap: {
      clusterId: "ClusterId",
      stepStates: "StepStates",
      stepIds: "StepIds",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
