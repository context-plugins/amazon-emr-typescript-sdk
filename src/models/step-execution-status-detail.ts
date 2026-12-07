import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateStepExecutionStatusDetailSchema,
  type StateStepExecutionStatusDetail,
} from "./state-step-execution-status-detail.js";

export type StepExecutionStatusDetail = {
  /** The state of the step. */
  state: StateStepExecutionStatusDetail;
  /** The creation date and time of the step. */
  creationDateTime: Date;
  /** The start date and time of the step. */
  startDateTime?: Date;
  /** The completion date and time of the step. */
  endDateTime?: Date;
  /** A description of the step's current state. */
  lastStateChangeReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepExecutionStatusDetailSchema: Schema<StepExecutionStatusDetail> =
  s.object<StepExecutionStatusDetail>(
    {
      state: stateStepExecutionStatusDetailSchema,
      creationDateTime: s.dateTime(),
      startDateTime: s.optional(s.dateTime()),
      endDateTime: s.optional(s.dateTime()),
      lastStateChangeReason: s.optional(s.string()),
      _keysMap: {
        state: "State",
        creationDateTime: "CreationDateTime",
        startDateTime: "StartDateTime",
        endDateTime: "EndDateTime",
        lastStateChangeReason: "LastStateChangeReason",
      },
    },
    { additionalProperties: s.json() },
  );
