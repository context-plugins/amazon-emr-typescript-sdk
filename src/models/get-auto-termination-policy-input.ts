import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutoTerminationPolicyInput = {
  /**
   * Specifies the ID of the Amazon EMR cluster for which the auto-termination policy will be
   * fetched.
   */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoTerminationPolicyInputSchema: Schema<GetAutoTerminationPolicyInput> =
  s.object<GetAutoTerminationPolicyInput>(
    {
      clusterId: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
      },
    },
    { additionalProperties: s.json() },
  );
