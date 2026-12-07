import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a CancelSteps Request. The value may be SUBMITTED or FAILED. */
export const StatusAmazonEmrStepApi = {
  Submitted: "SUBMITTED",
  Failed: "FAILED",
} as const;
export type StatusAmazonEmrStepApi =
  | (typeof StatusAmazonEmrStepApi)[keyof typeof StatusAmazonEmrStepApi]
  | (string & {});

export const statusAmazonEmrStepApiSchema: EnumSchema<StatusAmazonEmrStepApi> =
  s.enumOf<StatusAmazonEmrStepApi>(StatusAmazonEmrStepApi);
