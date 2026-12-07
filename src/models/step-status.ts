import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";
import { stateAmazonEmrStepApiSchema, type StateAmazonEmrStepApi } from "./state-amazon-emr-step-api.js";
import { stepStateChangeReasonSchema, type StepStateChangeReason } from "./step-state-change-reason.js";
import { stepTimelineSchema, type StepTimeline } from "./step-timeline.js";

export type StepStatus = {
  /** The execution state of the cluster step. */
  state?: StateAmazonEmrStepApi;
  stateChangeReason?: StepStateChangeReason;
  failureDetails?: FailureDetails;
  timeline?: StepTimeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepStatusSchema: Schema<StepStatus> = s.object<StepStatus>(
  {
    state: s.optional(s.lazy(() => stateAmazonEmrStepApiSchema)),
    stateChangeReason: s.optional(s.lazy(() => stepStateChangeReasonSchema)),
    failureDetails: s.optional(s.lazy(() => failureDetailsSchema)),
    timeline: s.optional(s.lazy(() => stepTimelineSchema)),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      failureDetails: "FailureDetails",
      timeline: "Timeline",
    },
  },
  { additionalProperties: s.json() },
);
