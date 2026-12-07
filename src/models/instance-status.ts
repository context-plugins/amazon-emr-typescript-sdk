import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceStateChangeReasonSchema,
  type InstanceStateChangeReason,
} from "./instance-state-change-reason.js";
import { instanceTimelineSchema, type InstanceTimeline } from "./instance-timeline.js";
import { stateInstanceStatusSchema, type StateInstanceStatus } from "./state-instance-status.js";

export type InstanceStatus = {
  /** The current state of the instance. */
  state?: StateInstanceStatus;
  stateChangeReason?: InstanceStateChangeReason;
  timeline?: InstanceTimeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStatusSchema: Schema<InstanceStatus> = s.object<InstanceStatus>(
  {
    state: s.optional(s.lazy(() => stateInstanceStatusSchema)),
    stateChangeReason: s.optional(s.lazy(() => instanceStateChangeReasonSchema)),
    timeline: s.optional(s.lazy(() => instanceTimelineSchema)),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      timeline: "Timeline",
    },
  },
  { additionalProperties: s.json() },
);
