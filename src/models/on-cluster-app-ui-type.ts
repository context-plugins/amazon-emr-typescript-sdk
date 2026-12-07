import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The application UI type associated with the cluster's application user interface presigned URL.
 */
export const OnClusterAppUiType = {
  SparkHistoryServer: "SparkHistoryServer",
  YarnTimelineService: "YarnTimelineService",
  TezUi: "TezUI",
  ApplicationMaster: "ApplicationMaster",
  JobHistoryServer: "JobHistoryServer",
  ResourceManager: "ResourceManager",
} as const;
export type OnClusterAppUiType = (typeof OnClusterAppUiType)[keyof typeof OnClusterAppUiType] | (string & {});

export const onClusterAppUiTypeSchema: EnumSchema<OnClusterAppUiType> =
  s.enumOf<OnClusterAppUiType>(OnClusterAppUiType);
