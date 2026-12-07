import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notebookExecutionSummarySchema,
  type NotebookExecutionSummary,
} from "./notebook-execution-summary.js";

export type ListNotebookExecutionsOutput = {
  /** A list of notebook executions. */
  notebookExecutions?: NotebookExecutionSummary[];
  /**
   * A pagination token that a subsequent ListNotebookExecutions can use to determine the next set
   * of results to retrieve.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotebookExecutionsOutputSchema: Schema<ListNotebookExecutionsOutput> =
  s.object<ListNotebookExecutionsOutput>(
    {
      notebookExecutions: s.optional(s.array(s.lazy(() => notebookExecutionSummarySchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        notebookExecutions: "NotebookExecutions",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
