import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetSessionEndpoint = {
  ElasticMapReduceGetSessionEndpoint: "ElasticMapReduce.GetSessionEndpoint",
} as const;
export type XAmzTargetGetSessionEndpoint =
  | (typeof XAmzTargetGetSessionEndpoint)[keyof typeof XAmzTargetGetSessionEndpoint]
  | (string & {});

export const xAmzTargetGetSessionEndpointSchema: EnumSchema<XAmzTargetGetSessionEndpoint> =
  s.enumOf<XAmzTargetGetSessionEndpoint>(XAmzTargetGetSessionEndpoint);
