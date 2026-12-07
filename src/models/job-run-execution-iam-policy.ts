import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobRunExecutionIamPolicy = {
  /** An IAM inline policy to use as an execution IAM policy. */
  policy?: string;
  /** A list of Amazon Resource Names (ARNs) to use as an execution IAM policy. */
  policyArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobRunExecutionIamPolicySchema: Schema<JobRunExecutionIamPolicy> =
  s.object<JobRunExecutionIamPolicy>(
    {
      policy: s.optional(s.string()),
      policyArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
