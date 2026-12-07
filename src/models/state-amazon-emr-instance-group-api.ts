import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the status of the automatic scaling policy. */
export const StateAmazonEmrInstanceGroupApi = {
  Pending: "PENDING",
  Attaching: "ATTACHING",
  Attached: "ATTACHED",
  Detaching: "DETACHING",
  Detached: "DETACHED",
  Failed: "FAILED",
} as const;
export type StateAmazonEmrInstanceGroupApi =
  | (typeof StateAmazonEmrInstanceGroupApi)[keyof typeof StateAmazonEmrInstanceGroupApi]
  | (string & {});

export const stateAmazonEmrInstanceGroupApiSchema: EnumSchema<StateAmazonEmrInstanceGroupApi> =
  s.enumOf<StateAmazonEmrInstanceGroupApi>(StateAmazonEmrInstanceGroupApi);
