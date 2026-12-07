import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPersistentAppUiPresignedUrl = {
  ElasticMapReduceGetPersistentAppUiPresignedUrl: "ElasticMapReduce.GetPersistentAppUIPresignedURL",
} as const;
export type XAmzTargetGetPersistentAppUiPresignedUrl =
  | (typeof XAmzTargetGetPersistentAppUiPresignedUrl)[keyof typeof XAmzTargetGetPersistentAppUiPresignedUrl]
  | (string & {});

export const xAmzTargetGetPersistentAppUiPresignedUrlSchema: EnumSchema<XAmzTargetGetPersistentAppUiPresignedUrl> =
  s.enumOf<XAmzTargetGetPersistentAppUiPresignedUrl>(XAmzTargetGetPersistentAppUiPresignedUrl);
