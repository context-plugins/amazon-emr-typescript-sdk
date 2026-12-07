import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamConfiguration = {
  /** The Amazon Resource Name (ARN) of the system role used by the security configuration. */
  systemRole?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamConfigurationSchema: Schema<IamConfiguration> = s.object<IamConfiguration>(
  {
    systemRole: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
