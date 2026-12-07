import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveAutoTerminationPolicyInput = {
  /**
   * Specifies the ID of the Amazon EMR cluster from which the auto-termination policy will be
   * removed.
   */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAutoTerminationPolicyInputSchema: Schema<RemoveAutoTerminationPolicyInput> =
  s.object<RemoveAutoTerminationPolicyInput>(
    {
      clusterId: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
      },
    },
    { additionalProperties: s.json() },
  );
