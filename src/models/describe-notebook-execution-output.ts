import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notebookExecutionSchema, type NotebookExecution } from "./notebook-execution.js";

export type DescribeNotebookExecutionOutput = {
  notebookExecution?: NotebookExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNotebookExecutionOutputSchema: Schema<DescribeNotebookExecutionOutput> =
  s.object<DescribeNotebookExecutionOutput>(
    {
      notebookExecution: s.optional(s.lazy(() => notebookExecutionSchema)),
      _keysMap: {
        notebookExecution: "NotebookExecution",
      },
    },
    { additionalProperties: s.json() },
  );
