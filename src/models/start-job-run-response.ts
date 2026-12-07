import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartJobRunResponse = {
  /** This output displays the started job run ID. */
  id?: string;
  /** This output displays the name of the started job run. */
  name?: string;
  /** This output lists the ARN of job run. */
  arn?: string;
  /** This output displays the virtual cluster ID for which the job run was submitted. */
  virtualClusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startJobRunResponseSchema: Schema<StartJobRunResponse> = s.object<StartJobRunResponse>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    virtualClusterId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
