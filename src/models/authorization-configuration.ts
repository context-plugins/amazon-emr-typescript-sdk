import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import {
  lakeFormationConfigurationSchema,
  type LakeFormationConfiguration,
} from "./lake-formation-configuration.js";

export type AuthorizationConfiguration = {
  lakeFormationConfiguration?: LakeFormationConfiguration;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationConfigurationSchema: Schema<AuthorizationConfiguration> =
  s.object<AuthorizationConfiguration>(
    {
      lakeFormationConfiguration: s.optional(s.lazy(() => lakeFormationConfigurationSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
