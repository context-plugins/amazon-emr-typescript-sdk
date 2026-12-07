import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetVisibleToAllUsersInput = {
  /** The unique identifier of the job flow (cluster). */
  jobFlowIds: string[];
  /**
   * A value of true indicates that an IAM principal in the Amazon Web Services account can perform
   * Amazon EMR actions on the cluster that the IAM policies attached to the principal allow. A
   * value of false indicates that only the IAM principal that created the cluster and the Amazon
   * Web Services root user can perform Amazon EMR actions on the cluster.
   */
  visibleToAllUsers: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setVisibleToAllUsersInputSchema: Schema<SetVisibleToAllUsersInput> =
  s.object<SetVisibleToAllUsersInput>(
    {
      jobFlowIds: s.array(s.string()),
      visibleToAllUsers: s.boolean(),
      _keysMap: {
        jobFlowIds: "JobFlowIds",
        visibleToAllUsers: "VisibleToAllUsers",
      },
    },
    { additionalProperties: s.json() },
  );
