import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsCertificateConfigurationSchema,
  type TlsCertificateConfiguration,
} from "./tls-certificate-configuration.js";

export type InTransitEncryptionConfiguration = {
  tlsCertificateConfiguration?: TlsCertificateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inTransitEncryptionConfigurationSchema: Schema<InTransitEncryptionConfiguration> =
  s.object<InTransitEncryptionConfiguration>(
    {
      tlsCertificateConfiguration: s.optional(s.lazy(() => tlsCertificateConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
