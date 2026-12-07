import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The output format for the notebook execution. */
export const OutputNotebookFormat = {
  Html: "HTML",
} as const;
export type OutputNotebookFormat =
  | (typeof OutputNotebookFormat)[keyof typeof OutputNotebookFormat]
  | (string & {});

export const outputNotebookFormatSchema: EnumSchema<OutputNotebookFormat> =
  s.enumOf<OutputNotebookFormat>(OutputNotebookFormat);
