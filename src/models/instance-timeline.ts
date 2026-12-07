import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTimeline = {
  /** The creation date and time of the instance. */
  creationDateTime?: Date;
  /** The date and time when the instance was ready to perform tasks. */
  readyDateTime?: Date;
  /** The date and time when the instance was terminated. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTimelineSchema: Schema<InstanceTimeline> = s.object<InstanceTimeline>(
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
