import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetManagedScalingPolicyInput = {
  /** Specifies the ID of the cluster for which the managed scaling policy will be fetched. */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getManagedScalingPolicyInputSchema: Schema<GetManagedScalingPolicyInput> =
  s.object<GetManagedScalingPolicyInput>(
    {
      clusterId: s.string(),
      _keysMap: {
        clusterId: "ClusterId",
      },
    },
    { additionalProperties: s.json() },
  );
