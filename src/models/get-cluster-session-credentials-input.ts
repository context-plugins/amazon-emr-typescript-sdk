import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetClusterSessionCredentialsInput = {
  /** The unique identifier of the cluster. */
  clusterId: string;
  /**
   * The Amazon Resource Name (ARN) of the runtime role for interactive workload submission on the
   * cluster. The runtime role can be a cross-account IAM role. The runtime role ARN is a
   * combination of account ID, role name, and role type using the following format:
   * arn:partition:service:region:account:resource.
   */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClusterSessionCredentialsInputSchema: Schema<GetClusterSessionCredentialsInput> =
  s.object<GetClusterSessionCredentialsInput>(
    {
      clusterId: s.string(),
      executionRoleArn: s.optional(s.string()),
      _keysMap: {
        clusterId: "ClusterId",
        executionRoleArn: "ExecutionRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
