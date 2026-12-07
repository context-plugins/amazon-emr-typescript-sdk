import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateVirtualClusterResponse = {
  /** This output contains the virtual cluster ID. */
  id?: string;
  /** This output contains the name of the virtual cluster. */
  name?: string;
  /** This output contains the ARN of virtual cluster. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVirtualClusterResponseSchema: Schema<CreateVirtualClusterResponse> =
  s.object<CreateVirtualClusterResponse>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
