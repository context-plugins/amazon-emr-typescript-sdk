import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoTerminationPolicySchema, type AutoTerminationPolicy } from "./auto-termination-policy.js";

export type PutAutoTerminationPolicyInput = {
  /**
   * Specifies the ID of the Amazon EMR cluster to which the auto-termination policy will be
   * attached.
   */
  clusterId: string;
  autoTerminationPolicy?: AutoTerminationPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAutoTerminationPolicyInputSchema: Schema<PutAutoTerminationPolicyInput> =
  s.object<PutAutoTerminationPolicyInput>(
    {
      clusterId: s.string(),
      autoTerminationPolicy: s.optional(s.lazy(() => autoTerminationPolicySchema)),
      _keysMap: {
        clusterId: "ClusterId",
        autoTerminationPolicy: "AutoTerminationPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
