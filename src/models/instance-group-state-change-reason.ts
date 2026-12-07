import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInstanceGroupStateChangeReasonSchema,
  type CodeInstanceGroupStateChangeReason,
} from "./code-instance-group-state-change-reason.js";

export type InstanceGroupStateChangeReason = {
  /** The programmable code for the state change reason. */
  code?: CodeInstanceGroupStateChangeReason;
  /** The status change reason description. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceGroupStateChangeReasonSchema: Schema<InstanceGroupStateChangeReason> =
  s.object<InstanceGroupStateChangeReason>(
    {
      code: s.optional(s.lazy(() => codeInstanceGroupStateChangeReasonSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
