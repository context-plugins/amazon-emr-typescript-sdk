import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeClusterInput = {
  /** The identifier of the cluster to describe. */
  clusterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClusterInputSchema: Schema<DescribeClusterInput> = s.object<DescribeClusterInput>(
  {
    clusterId: s.string(),
    _keysMap: {
      clusterId: "ClusterId",
    },
  },
  { additionalProperties: s.json() },
);
