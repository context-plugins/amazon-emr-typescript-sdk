import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterStateChangeReasonSchema,
  type ClusterStateChangeReason,
} from "./cluster-state-change-reason.js";
import { clusterTimelineSchema, type ClusterTimeline } from "./cluster-timeline.js";
import { errorDetailSchema, type ErrorDetail } from "./error-detail.js";
import { stateSchema, type State } from "./state.js";

export type ClusterStatus = {
  /** The current state of the cluster. */
  state?: State;
  stateChangeReason?: ClusterStateChangeReason;
  timeline?: ClusterTimeline;
  /**
   * A list of tuples that provides information about the errors that caused a cluster to terminate.
   * This structure can contain up to 10 different ErrorDetail tuples.
   */
  errorDetails?: ErrorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterStatusSchema: Schema<ClusterStatus> = s.object<ClusterStatus>(
  {
    state: s.optional(s.lazy(() => stateSchema)),
    stateChangeReason: s.optional(s.lazy(() => clusterStateChangeReasonSchema)),
    timeline: s.optional(s.lazy(() => clusterTimelineSchema)),
    errorDetails: s.optional(s.array(s.lazy(() => errorDetailSchema))),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      timeline: "Timeline",
      errorDetails: "ErrorDetails",
    },
  },
  { additionalProperties: s.json() },
);
