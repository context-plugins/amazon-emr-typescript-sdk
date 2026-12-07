import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notebookS3LocationForOutputSchema,
  type NotebookS3LocationForOutput,
} from "./notebook-s3-location-for-output.js";
import { statusSchema, type Status } from "./status.js";

export type NotebookExecutionSummary = {
  /** The unique identifier of the notebook execution. */
  notebookExecutionId?: string;
  /** The unique identifier of the editor associated with the notebook execution. */
  editorId?: string;
  /** The name of the notebook execution. */
  notebookExecutionName?: string;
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
  /** The timestamp when notebook execution started. */
  endTime?: Date;
  notebookS3Location?: NotebookS3LocationForOutput;
  /** The unique ID of the execution engine for the notebook execution. */
  executionEngineId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookExecutionSummarySchema: Schema<NotebookExecutionSummary> =
  s.object<NotebookExecutionSummary>(
    {
      notebookExecutionId: s.optional(s.string()),
      editorId: s.optional(s.string()),
      notebookExecutionName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusSchema)),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      notebookS3Location: s.optional(s.lazy(() => notebookS3LocationForOutputSchema)),
      executionEngineId: s.optional(s.string()),
      _keysMap: {
        notebookExecutionId: "NotebookExecutionId",
        editorId: "EditorId",
        notebookExecutionName: "NotebookExecutionName",
        status: "Status",
        startTime: "StartTime",
        endTime: "EndTime",
        notebookS3Location: "NotebookS3Location",
        executionEngineId: "ExecutionEngineId",
      },
    },
    { additionalProperties: s.json() },
  );
