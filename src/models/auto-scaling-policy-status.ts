import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingPolicyStateChangeReasonSchema,
  type AutoScalingPolicyStateChangeReason,
} from "./auto-scaling-policy-state-change-reason.js";
import {
  stateAmazonEmrInstanceGroupApiSchema,
  type StateAmazonEmrInstanceGroupApi,
} from "./state-amazon-emr-instance-group-api.js";

export type AutoScalingPolicyStatus = {
  /** Indicates the status of the automatic scaling policy. */
  state?: StateAmazonEmrInstanceGroupApi;
  stateChangeReason?: AutoScalingPolicyStateChangeReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingPolicyStatusSchema: Schema<AutoScalingPolicyStatus> =
  s.object<AutoScalingPolicyStatus>(
    {
      state: s.optional(s.lazy(() => stateAmazonEmrInstanceGroupApiSchema)),
      stateChangeReason: s.optional(s.lazy(() => autoScalingPolicyStateChangeReasonSchema)),
      _keysMap: {
        state: "State",
        stateChangeReason: "StateChangeReason",
      },
    },
    { additionalProperties: s.json() },
  );
