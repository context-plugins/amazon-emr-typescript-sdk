import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelJobRunResponse = {
  /** The output contains the ID of the cancelled job run. */
  id?: string;
  /** The output contains the virtual cluster ID for which the job run is cancelled. */
  virtualClusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelJobRunResponseSchema: Schema<CancelJobRunResponse> = s.object<CancelJobRunResponse>(
  {
    id: s.optional(s.string()),
    virtualClusterId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
