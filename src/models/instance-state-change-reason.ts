import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInstanceStateChangeReasonSchema,
  type CodeInstanceStateChangeReason,
} from "./code-instance-state-change-reason.js";

export type InstanceStateChangeReason = {
  /** The programmable code for the state change reason. */
  code?: CodeInstanceStateChangeReason;
  /** The status change reason description. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStateChangeReasonSchema: Schema<InstanceStateChangeReason> =
  s.object<InstanceStateChangeReason>(
    {
      code: s.optional(s.lazy(() => codeInstanceStateChangeReasonSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
