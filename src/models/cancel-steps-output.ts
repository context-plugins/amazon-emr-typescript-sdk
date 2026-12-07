import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cancelStepsInfoSchema, type CancelStepsInfo } from "./cancel-steps-info.js";

export type CancelStepsOutput = {
  /**
   * A list of CancelStepsInfo, which shows the status of specified cancel requests for each StepID
   * specified.
   */
  cancelStepsInfoList?: CancelStepsInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelStepsOutputSchema: Schema<CancelStepsOutput> = s.object<CancelStepsOutput>(
  {
    cancelStepsInfoList: s.optional(s.array(s.lazy(() => cancelStepsInfoSchema))),
    _keysMap: {
      cancelStepsInfoList: "CancelStepsInfoList",
    },
  },
  { additionalProperties: s.json() },
);
