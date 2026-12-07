import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApplicationResponse = {
  /** The output contains the application ID. */
  applicationId: string;
  /** The output contains the name of the application. */
  name?: string;
  /** The output contains the ARN of the application. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApplicationResponseSchema: Schema<CreateApplicationResponse> =
  s.object<CreateApplicationResponse>(
    {
      applicationId: s.string(),
      name: s.optional(s.string()),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
