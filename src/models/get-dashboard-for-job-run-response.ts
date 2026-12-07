import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDashboardForJobRunResponse = {
  /** The URL to view job run's dashboard. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardForJobRunResponseSchema: Schema<GetDashboardForJobRunResponse> =
  s.object<GetDashboardForJobRunResponse>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
