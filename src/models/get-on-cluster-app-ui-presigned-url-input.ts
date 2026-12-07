import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { onClusterAppUiTypeSchema, type OnClusterAppUiType } from "./on-cluster-app-ui-type.js";

export type GetOnClusterAppUiPresignedUrlInput = {
  /** The cluster ID associated with the cluster's application user interface presigned URL. */
  clusterId: string;
  /**
   * The application UI type associated with the cluster's application user interface presigned URL.
   */
  onClusterAppUiType?: OnClusterAppUiType;
  /** The application ID associated with the cluster's application user interface presigned URL. */
  applicationId?: string;
  /** Determines if the user interface presigned URL is for a dry run. */
  dryRun?: boolean;
  /**
   * The execution role ARN associated with the cluster's application user interface presigned URL.
   */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOnClusterAppUiPresignedUrlInputSchema: Schema<GetOnClusterAppUiPresignedUrlInput> =
  s.object<GetOnClusterAppUiPresignedUrlInput>(
    {
      clusterId: s.string(),
      onClusterAppUiType: s.optional(s.lazy(() => onClusterAppUiTypeSchema)),
      applicationId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      executionRoleArn: s.optional(s.string()),
      _keysMap: {
        clusterId: "ClusterId",
        onClusterAppUiType: "OnClusterAppUIType",
        applicationId: "ApplicationId",
        dryRun: "DryRun",
        executionRoleArn: "ExecutionRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
