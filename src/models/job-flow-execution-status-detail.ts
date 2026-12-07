import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateJobFlowExecutionStatusDetailSchema,
  type StateJobFlowExecutionStatusDetail,
} from "./state-job-flow-execution-status-detail.js";

export type JobFlowExecutionStatusDetail = {
  /** The state of the job flow. */
  state: StateJobFlowExecutionStatusDetail;
  /** The creation date and time of the job flow. */
  creationDateTime: Date;
  /** The start date and time of the job flow. */
  startDateTime?: Date;
  /** The date and time when the job flow was ready to start running bootstrap actions. */
  readyDateTime?: Date;
  /** The completion date and time of the job flow. */
  endDateTime?: Date;
  /** Description of the job flow last changed state. */
  lastStateChangeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobFlowExecutionStatusDetailSchema: Schema<JobFlowExecutionStatusDetail> =
  s.object<JobFlowExecutionStatusDetail>(
    {
      state: stateJobFlowExecutionStatusDetailSchema,
      creationDateTime: s.dateTime(),
      startDateTime: s.optional(s.dateTime()),
      readyDateTime: s.optional(s.dateTime()),
      endDateTime: s.optional(s.dateTime()),
      lastStateChangeReason: s.optional(s.string()),
      _keysMap: {
        state: "State",
        creationDateTime: "CreationDateTime",
        startDateTime: "StartDateTime",
        readyDateTime: "ReadyDateTime",
        endDateTime: "EndDateTime",
        lastStateChangeReason: "LastStateChangeReason",
      },
    },
    { additionalProperties: s.json() },
  );
