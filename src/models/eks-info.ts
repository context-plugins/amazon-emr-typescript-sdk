import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EksInfo = {
  /** The namespaces of the Amazon EKS cluster. */
  namespace?: string;
  /**
   * The nodeLabel of the nodes where the resources of this virtual cluster can get scheduled. It
   * requires relevant scaling and policy engine addons.
   */
  nodeLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eksInfoSchema: Schema<EksInfo> = s.object<EksInfo>(
  {
    namespace: s.optional(s.string()),
    nodeLabel: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
