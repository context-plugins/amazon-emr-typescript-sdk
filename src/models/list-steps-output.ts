import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepSummarySchema, type StepSummary } from "./step-summary.js";

export type ListStepsOutput = {
  /** The filtered list of steps for the cluster. */
  steps?: StepSummary[];
  /**
   * The maximum number of steps that a single ListSteps action returns is 50. To return a longer
   * list of steps, use multiple ListSteps actions along with the Marker parameter, which is a
   * pagination token that indicates the next set of results to retrieve.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStepsOutputSchema: Schema<ListStepsOutput> = s.object<ListStepsOutput>(
  {
    steps: s.optional(s.array(s.lazy(() => stepSummarySchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      steps: "Steps",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
