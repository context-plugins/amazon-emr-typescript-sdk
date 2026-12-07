import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePersistentAppUi = {
  ElasticMapReduceCreatePersistentAppUi: "ElasticMapReduce.CreatePersistentAppUI",
} as const;
export type XAmzTargetCreatePersistentAppUi =
  | (typeof XAmzTargetCreatePersistentAppUi)[keyof typeof XAmzTargetCreatePersistentAppUi]
  | (string & {});

export const xAmzTargetCreatePersistentAppUiSchema: EnumSchema<XAmzTargetCreatePersistentAppUi> =
  s.enumOf<XAmzTargetCreatePersistentAppUi>(XAmzTargetCreatePersistentAppUi);
