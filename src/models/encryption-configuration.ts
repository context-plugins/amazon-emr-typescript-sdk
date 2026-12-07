import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inTransitEncryptionConfigurationSchema,
  type InTransitEncryptionConfiguration,
} from "./in-transit-encryption-configuration.js";

export type EncryptionConfiguration = {
  inTransitEncryptionConfiguration?: InTransitEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      inTransitEncryptionConfiguration: s.optional(s.lazy(() => inTransitEncryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
