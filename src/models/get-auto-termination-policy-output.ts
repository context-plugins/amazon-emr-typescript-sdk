import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTerminationPolicySchema, type AutoTerminationPolicy } from "./auto-termination-policy.js";

export type GetAutoTerminationPolicyOutput = {
  autoTerminationPolicy?: AutoTerminationPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoTerminationPolicyOutputSchema: Schema<GetAutoTerminationPolicyOutput> =
  s.object<GetAutoTerminationPolicyOutput>(
    {
      autoTerminationPolicy: s.optional(s.lazy(() => autoTerminationPolicySchema)),
      _keysMap: {
        autoTerminationPolicy: "AutoTerminationPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
