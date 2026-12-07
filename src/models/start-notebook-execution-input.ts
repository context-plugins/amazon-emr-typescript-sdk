import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionEngineConfigSchema, type ExecutionEngineConfig } from "./execution-engine-config.js";
import {
  notebookS3LocationFromInputSchema,
  type NotebookS3LocationFromInput,
} from "./notebook-s3-location-from-input.js";
import { outputNotebookFormatSchema, type OutputNotebookFormat } from "./output-notebook-format.js";
import {
  outputNotebookS3LocationFromInputSchema,
  type OutputNotebookS3LocationFromInput,
} from "./output-notebook-s3-location-from-input.js";
import { tagSchema, type Tag } from "./tag.js";

export type StartNotebookExecutionInput = {
  /** The unique identifier of the Amazon EMR Notebook to use for notebook execution. */
  editorId?: string;
  /**
   * The path and file name of the notebook file for this execution, relative to the path specified
   * for the Amazon EMR Notebook. For example, if you specify a path of s3://MyBucket/MyNotebooks
   * when you create an Amazon EMR Notebook for a notebook with an ID of e-ABCDEFGHIJK1234567890ABCD
   * (the EditorID of this request), and you specify a RelativePath of
   * my_notebook_executions/notebook_execution.ipynb, the location of the file for the notebook
   * execution is
   * s3://MyBucket/MyNotebooks/e-ABCDEFGHIJK1234567890ABCD/my_notebook_executions/notebook_execution.ipynb.
   */
  relativePath?: string;
  /** An optional name for the notebook execution. */
  notebookExecutionName?: string;
  /** Input parameters in JSON format passed to the Amazon EMR Notebook at runtime for execution. */
  notebookParams?: string;
  executionEngine: ExecutionEngineConfig;
  /**
   * The name or ARN of the IAM role that is used as the service role for Amazon EMR (the Amazon EMR
   * role) for the notebook execution.
   */
  serviceRole: string;
  /**
   * The unique identifier of the Amazon EC2 security group to associate with the Amazon EMR
   * Notebook for this notebook execution.
   */
  notebookInstanceSecurityGroupId?: string;
  /**
   * A list of tags associated with a notebook execution. Tags are user-defined key-value pairs that
   * consist of a required key string with a maximum of 128 characters and an optional value string
   * with a maximum of 256 characters.
   */
  tags?: Tag[];
  notebookS3Location?: NotebookS3LocationFromInput;
  outputNotebookS3Location?: OutputNotebookS3LocationFromInput;
  /** The output format for the notebook execution. */
  outputNotebookFormat?: OutputNotebookFormat;
  /** The environment variables associated with the notebook execution. */
  environmentVariables?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookExecutionInputSchema: Schema<StartNotebookExecutionInput> =
  s.object<StartNotebookExecutionInput>(
    {
      editorId: s.optional(s.string()),
      relativePath: s.optional(s.string()),
      notebookExecutionName: s.optional(s.string()),
      notebookParams: s.optional(s.string()),
      executionEngine: executionEngineConfigSchema,
      serviceRole: s.string(),
      notebookInstanceSecurityGroupId: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      notebookS3Location: s.optional(s.lazy(() => notebookS3LocationFromInputSchema)),
      outputNotebookS3Location: s.optional(s.lazy(() => outputNotebookS3LocationFromInputSchema)),
      outputNotebookFormat: s.optional(s.lazy(() => outputNotebookFormatSchema)),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        editorId: "EditorId",
        relativePath: "RelativePath",
        notebookExecutionName: "NotebookExecutionName",
        notebookParams: "NotebookParams",
        executionEngine: "ExecutionEngine",
        serviceRole: "ServiceRole",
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
