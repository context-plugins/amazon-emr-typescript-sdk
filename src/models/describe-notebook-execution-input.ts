import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeNotebookExecutionInput = {
  /** The unique identifier of the notebook execution. */
  notebookExecutionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNotebookExecutionInputSchema: Schema<DescribeNotebookExecutionInput> =
  s.object<DescribeNotebookExecutionInput>(
    {
      notebookExecutionId: s.string(),
      _keysMap: {
        notebookExecutionId: "NotebookExecutionId",
      },
    },
    { additionalProperties: s.json() },
  );
