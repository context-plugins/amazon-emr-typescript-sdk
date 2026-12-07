import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVirtualClusterResponse = {
  /** This output contains the ID of the virtual cluster that will be deleted. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVirtualClusterResponseSchema: Schema<DeleteVirtualClusterResponse> =
  s.object<DeleteVirtualClusterResponse>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
