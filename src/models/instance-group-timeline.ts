import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceGroupTimeline = {
  /** The creation date and time of the instance group. */
  creationDateTime?: Date;
  /** The date and time when the instance group became ready to perform tasks. */
  readyDateTime?: Date;
  /** The date and time when the instance group terminated. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupTimelineSchema: Schema<InstanceGroupTimeline> = s.object<InstanceGroupTimeline>(
  {
    creationDateTime: s.optional(s.dateTime()),
    readyDateTime: s.optional(s.dateTime()),
    endDateTime: s.optional(s.dateTime()),
    _keysMap: {
      creationDateTime: "CreationDateTime",
      readyDateTime: "ReadyDateTime",
      endDateTime: "EndDateTime",
    },
  },
  { additionalProperties: s.json() },
);
