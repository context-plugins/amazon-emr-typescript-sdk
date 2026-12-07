import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepTimeline = {
  /** The date and time when the cluster step was created. */
  creationDateTime?: Date;
  /** The date and time when the cluster step execution started. */
  startDateTime?: Date;
  /** The date and time when the cluster step execution completed or failed. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepTimelineSchema: Schema<StepTimeline> = s.object<StepTimeline>(
  {
    creationDateTime: s.optional(s.dateTime()),
    startDateTime: s.optional(s.dateTime()),
    endDateTime: s.optional(s.dateTime()),
    _keysMap: {
      creationDateTime: "CreationDateTime",
      startDateTime: "StartDateTime",
      endDateTime: "EndDateTime",
    },
  },
  { additionalProperties: s.json() },
);
