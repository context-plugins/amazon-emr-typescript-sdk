import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceFleetTimeline = {
  /** The time and date the instance fleet was created. */
  creationDateTime?: Date;
  /** The time and date the instance fleet was ready to run jobs. */
  readyDateTime?: Date;
  /** The time and date the instance fleet terminated. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetTimelineSchema: Schema<InstanceFleetTimeline> = s.object<InstanceFleetTimeline>(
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
