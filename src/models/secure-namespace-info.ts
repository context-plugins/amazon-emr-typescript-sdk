import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecureNamespaceInfo = {
  /** The ID of the Amazon EKS cluster where Amazon EMR on EKS jobs run. */
  clusterId?: string;
  /** The namespace of the Amazon EKS cluster where the system jobs run. */
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secureNamespaceInfoSchema: Schema<SecureNamespaceInfo> = s.object<SecureNamespaceInfo>(
  {
    clusterId: s.optional(s.string()),
    namespace: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
