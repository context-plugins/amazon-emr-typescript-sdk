import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ClusterStateChangeReason = {
  /** The programmatic code for the state change reason. */
  code?: Code;
  /** The descriptive message for the state change reason. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterStateChangeReasonSchema: Schema<ClusterStateChangeReason> =
  s.object<ClusterStateChangeReason>(
    {
      code: s.optional(s.lazy(() => codeSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
