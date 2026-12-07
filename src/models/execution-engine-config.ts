import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonEmrNotebookExecutionApiSchema,
  type TypeAmazonEmrNotebookExecutionApi,
} from "./type-amazon-emr-notebook-execution-api.js";

export type ExecutionEngineConfig = {
  /**
   * The unique identifier of the execution engine. For an Amazon EMR cluster, this is the cluster
   * ID.
   */
  id: string;
  /** The type of execution engine. A value of EMR specifies an Amazon EMR cluster. */
  type?: TypeAmazonEmrNotebookExecutionApi;
  /**
   * An optional unique ID of an Amazon EC2 security group to associate with the master instance of
   * the Amazon EMR cluster for this notebook execution. For more information see Specifying Amazon
   * EC2 Security Groups for Amazon EMR Notebooks in the EMR Management Guide.
   */
  masterInstanceSecurityGroupId?: string;
  /** The execution role ARN required for the notebook execution. */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionEngineConfigSchema: Schema<ExecutionEngineConfig> = s.object<ExecutionEngineConfig>(
  {
    id: s.string(),
    type: s.optional(s.lazy(() => typeAmazonEmrNotebookExecutionApiSchema)),
    masterInstanceSecurityGroupId: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      type: "Type",
      masterInstanceSecurityGroupId: "MasterInstanceSecurityGroupId",
      executionRoleArn: "ExecutionRoleArn",
    },
  },
  { additionalProperties: s.json() },
);
