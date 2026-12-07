import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePersistentAppUi = {
  ElasticMapReduceDescribePersistentAppUi: "ElasticMapReduce.DescribePersistentAppUI",
} as const;
export type XAmzTargetDescribePersistentAppUi =
  | (typeof XAmzTargetDescribePersistentAppUi)[keyof typeof XAmzTargetDescribePersistentAppUi]
  | (string & {});

export const xAmzTargetDescribePersistentAppUiSchema: EnumSchema<XAmzTargetDescribePersistentAppUi> =
  s.enumOf<XAmzTargetDescribePersistentAppUi>(XAmzTargetDescribePersistentAppUi);
