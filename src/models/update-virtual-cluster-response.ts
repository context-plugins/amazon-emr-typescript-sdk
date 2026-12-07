import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { virtualClusterSchema, type VirtualCluster } from "./virtual-cluster.js";

export type UpdateVirtualClusterResponse = {
  virtualCluster?: VirtualCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVirtualClusterResponseSchema: Schema<UpdateVirtualClusterResponse> =
  s.object<UpdateVirtualClusterResponse>(
    {
      virtualCluster: s.optional(s.lazy(() => virtualClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
