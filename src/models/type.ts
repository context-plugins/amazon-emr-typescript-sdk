import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’. */
export const Type = {
  Number: "NUMBER",
  String: "STRING",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
