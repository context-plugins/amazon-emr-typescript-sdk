import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamConfigurationSchema, type IamConfiguration } from "./iam-configuration.js";
import {
  identityCenterConfigurationSchema,
  type IdentityCenterConfiguration,
} from "./identity-center-configuration.js";

export type AuthenticationConfiguration = {
  identityCenterConfiguration?: IdentityCenterConfiguration;
  iamConfiguration?: IamConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationSchema: Schema<AuthenticationConfiguration> =
  s.object<AuthenticationConfiguration>(
    {
      identityCenterConfiguration: s.optional(s.lazy(() => identityCenterConfigurationSchema)),
      iamConfiguration: s.optional(s.lazy(() => iamConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
