import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterTimeline = {
  /** The creation date and time of the cluster. */
  creationDateTime?: Date;
  /** The date and time when the cluster was ready to run steps. */
  readyDateTime?: Date;
  /** The date and time when the cluster was terminated. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterTimelineSchema: Schema<ClusterTimeline> = s.object<ClusterTimeline>(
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
