import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceGroupStateChangeReasonSchema,
  type InstanceGroupStateChangeReason,
} from "./instance-group-state-change-reason.js";
import { instanceGroupTimelineSchema, type InstanceGroupTimeline } from "./instance-group-timeline.js";
import {
  stateInstanceGroupStatusSchema,
  type StateInstanceGroupStatus,
} from "./state-instance-group-status.js";

export type InstanceGroupStatus = {
  /** The current state of the instance group. */
  state?: StateInstanceGroupStatus;
  stateChangeReason?: InstanceGroupStateChangeReason;
  timeline?: InstanceGroupTimeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupStatusSchema: Schema<InstanceGroupStatus> = s.object<InstanceGroupStatus>(
  {
    state: s.optional(s.lazy(() => stateInstanceGroupStatusSchema)),
    stateChangeReason: s.optional(s.lazy(() => instanceGroupStateChangeReasonSchema)),
    timeline: s.optional(s.lazy(() => instanceGroupTimelineSchema)),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      timeline: "Timeline",
    },
  },
  { additionalProperties: s.json() },
);
