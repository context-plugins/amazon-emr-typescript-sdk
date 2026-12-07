import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartNotebookExecutionOutput = {
  /** The unique identifier of the notebook execution. */
  notebookExecutionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNotebookExecutionOutputSchema: Schema<StartNotebookExecutionOutput> =
  s.object<StartNotebookExecutionOutput>(
    {
      notebookExecutionId: s.optional(s.string()),
      _keysMap: {
        notebookExecutionId: "NotebookExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
