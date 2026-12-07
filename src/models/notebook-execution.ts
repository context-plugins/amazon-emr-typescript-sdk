import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionEngineConfigSchema, type ExecutionEngineConfig } from "./execution-engine-config.js";
import {
  notebookS3LocationForOutputSchema,
  type NotebookS3LocationForOutput,
} from "./notebook-s3-location-for-output.js";
import { outputNotebookFormatSchema, type OutputNotebookFormat } from "./output-notebook-format.js";
import {
  outputNotebookS3LocationForOutputSchema,
  type OutputNotebookS3LocationForOutput,
} from "./output-notebook-s3-location-for-output.js";
import { statusSchema, type Status } from "./status.js";
import { tagSchema, type Tag } from "./tag.js";

export type NotebookExecution = {
  /** The unique identifier of a notebook execution. */
  notebookExecutionId?: string;
  /** The unique identifier of the Amazon EMR Notebook that is used for the notebook execution. */
  editorId?: string;
  executionEngine?: ExecutionEngineConfig;
  /** A name for the notebook execution. */
  notebookExecutionName?: string;
  /** Input parameters in JSON format passed to the Amazon EMR Notebook at runtime for execution. */
  notebookParams?: string;
  /**
   * The status of the notebook execution. START_PENDING indicates that the cluster has received the
   * execution request but execution has not begun. STARTING indicates that the execution is
   * starting on the cluster. RUNNING indicates that the execution is being processed by the
   * cluster. FINISHING indicates that execution processing is in the final stages. FINISHED
   * indicates that the execution has completed without error. FAILING indicates that the execution
   * is failing and will not finish successfully. FAILED indicates that the execution failed.
   * STOP_PENDING indicates that the cluster has received a S
   */
  status?: Status;
  /** The timestamp when notebook execution started. */
  startTime?: Date;
  /** The timestamp when notebook execution ended. */
  endTime?: Date;
  /** The Amazon Resource Name (ARN) of the notebook execution. */
  arn?: string;
  /** The location of the notebook execution's output file in Amazon S3. */
  outputNotebookUri?: string;
  /** The reason for the latest status change of the notebook execution. */
  lastStateChangeReason?: string;
  /**
   * The unique identifier of the Amazon EC2 security group associated with the Amazon EMR Notebook
   * instance. For more information see Specifying Amazon EC2 Security Groups for Amazon EMR
   * Notebooks in the Amazon EMR Management Guide.
   */
  notebookInstanceSecurityGroupId?: string;
  /**
   * A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that
   * consist of a required key string with a maximum of 128 characters and an optional value string
   * with a maximum of 256 characters.
   */
  tags?: Tag[];
  notebookS3Location?: NotebookS3LocationForOutput;
  outputNotebookS3Location?: OutputNotebookS3LocationForOutput;
  /** The output format for the notebook execution. */
  outputNotebookFormat?: OutputNotebookFormat;
  /** The environment variables associated with the notebook execution. */
  environmentVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookExecutionSchema: Schema<NotebookExecution> = s.object<NotebookExecution>(
  {
    notebookExecutionId: s.optional(s.string()),
    editorId: s.optional(s.string()),
    executionEngine: s.optional(s.lazy(() => executionEngineConfigSchema)),
    notebookExecutionName: s.optional(s.string()),
    notebookParams: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    arn: s.optional(s.string()),
    outputNotebookUri: s.optional(s.string()),
    lastStateChangeReason: s.optional(s.string()),
    notebookInstanceSecurityGroupId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    notebookS3Location: s.optional(s.lazy(() => notebookS3LocationForOutputSchema)),
    outputNotebookS3Location: s.optional(s.lazy(() => outputNotebookS3LocationForOutputSchema)),
    outputNotebookFormat: s.optional(s.lazy(() => outputNotebookFormatSchema)),
    environmentVariables: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      notebookExecutionId: "NotebookExecutionId",
      editorId: "EditorId",
      executionEngine: "ExecutionEngine",
      notebookExecutionName: "NotebookExecutionName",
      notebookParams: "NotebookParams",
      status: "Status",
      startTime: "StartTime",
      endTime: "EndTime",
      arn: "Arn",
      outputNotebookUri: "OutputNotebookURI",
      lastStateChangeReason: "LastStateChangeReason",
      notebookInstanceSecurityGroupId: "NotebookInstanceSecurityGroupId",
      tags: "Tags",
      notebookS3Location: "NotebookS3Location",
      outputNotebookS3Location: "OutputNotebookS3Location",
      outputNotebookFormat: "OutputNotebookFormat",
      environmentVariables: "EnvironmentVariables",
    },
  },
  { additionalProperties: s.json() },
);
