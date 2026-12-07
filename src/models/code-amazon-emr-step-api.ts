import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The programmable code for the state change reason. Note: Currently, the service provides no code
 * for the state change.
 */
export const CodeAmazonEmrStepApi = {
  None: "NONE",
} as const;
export type CodeAmazonEmrStepApi =
  | (typeof CodeAmazonEmrStepApi)[keyof typeof CodeAmazonEmrStepApi]
  | (string & {});

export const codeAmazonEmrStepApiSchema: EnumSchema<CodeAmazonEmrStepApi> =
  s.enumOf<CodeAmazonEmrStepApi>(CodeAmazonEmrStepApi);
