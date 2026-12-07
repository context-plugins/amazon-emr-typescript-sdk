import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type TemplateParameterConfiguration = {
  /** The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’. */
  type?: Type;
  /** The default value for the job template parameter. */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateParameterConfigurationSchema: Schema<TemplateParameterConfiguration> =
  s.object<TemplateParameterConfiguration>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
      defaultValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
