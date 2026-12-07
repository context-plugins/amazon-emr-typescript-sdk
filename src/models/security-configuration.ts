import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityConfigurationDataSchema,
  type SecurityConfigurationData,
} from "./security-configuration-data.js";

export type SecurityConfiguration = {
  /** The ID of the security configuration. */
  id?: string;
  /** The name of the security configuration. */
  name?: string;
  /** The ARN (Amazon Resource Name) of the security configuration. */
  arn?: string;
  /** The date and time that the job run was created. */
  createdAt?: Date;
  /** The user who created the job run. */
  createdBy?: string;
  securityConfigurationData?: SecurityConfigurationData;
  /** The tags to assign to the security configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityConfigurationSchema: Schema<SecurityConfiguration> = s.object<SecurityConfiguration>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    securityConfigurationData: s.optional(s.lazy(() => securityConfigurationDataSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
