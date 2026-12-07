import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { secureNamespaceInfoSchema, type SecureNamespaceInfo } from "./secure-namespace-info.js";

export type LakeFormationConfiguration = {
  /** The session tag to authorize Amazon EMR on EKS for API calls to Lake Formation. */
  authorizedSessionTagValue?: string;
  secureNamespaceInfo?: SecureNamespaceInfo;
  /**
   * The query engine IAM role ARN that is tied to the secure Spark job. The QueryEngine role
   * assumes the JobExecutionRole to execute all the Lake Formation calls.
   */
  queryEngineRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakeFormationConfigurationSchema: Schema<LakeFormationConfiguration> =
  s.object<LakeFormationConfiguration>(
    {
      authorizedSessionTagValue: s.optional(s.string()),
      secureNamespaceInfo: s.optional(s.lazy(() => secureNamespaceInfoSchema)),
      queryEngineRoleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
