import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListNotebookExecutionsInputSchema,
  type StatusListNotebookExecutionsInput,
} from "./status-list-notebook-executions-input.js";

export type ListNotebookExecutionsInput = {
  /** The unique ID of the editor associated with the notebook execution. */
  editorId?: string;
  /**
   * The status filter for listing notebook executions. START_PENDING indicates that the cluster has
   * received the execution request but execution has not begun. STARTING indicates that the
   * execution is starting on the cluster. RUNNING indicates that the execution is being processed
   * by the cluster. FINISHING indicates that execution processing is in the final stages. FINISHED
   * indicates that the execution has completed without error. FAILING indicates that the execution
   * is failing and will not finish successfully. FAILED indicates that the execution failed.
   * STOP_PENDING indicates that the cluster has
   */
  status?: StatusListNotebookExecutionsInput;
  /**
   * The beginning of time range filter for listing notebook executions. The default is the
   * timestamp of 30 days ago.
   */
  from?: Date;
  /**
   * The end of time range filter for listing notebook executions. The default is the current
   * timestamp.
   */
  to?: Date;
  /**
   * The pagination token, returned by a previous ListNotebookExecutions call, that indicates the
   * start of the list for this ListNotebookExecutions call.
   */
  marker?: string;
  /** The unique ID of the execution engine. */
  executionEngineId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotebookExecutionsInputSchema: Schema<ListNotebookExecutionsInput> =
  s.object<ListNotebookExecutionsInput>(
    {
      editorId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusListNotebookExecutionsInputSchema)),
      from: s.optional(s.dateTime()),
      to: s.optional(s.dateTime()),
      marker: s.optional(s.string()),
      executionEngineId: s.optional(s.string()),
      _keysMap: {
        editorId: "EditorId",
        status: "Status",
        from: "From",
        to: "To",
        marker: "Marker",
        executionEngineId: "ExecutionEngineId",
      },
    },
    { additionalProperties: s.json() },
  );
