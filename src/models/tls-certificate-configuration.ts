import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateProviderTypeSchema, type CertificateProviderType } from "./certificate-provider-type.js";

export type TlsCertificateConfiguration = {
  /** The TLS certificate type. Acceptable values: PEM or Custom. */
  certificateProviderType?: CertificateProviderType;
  /**
   * Secrets Manager ARN that contains the public TLS certificate contents, used for communication
   * between the user job and the system job.
   */
  publicCertificateSecretArn?: string;
  /**
   * Secrets Manager ARN that contains the private TLS certificate contents, used for communication
   * between the user job and the system job.
   */
  privateCertificateSecretArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsCertificateConfigurationSchema: Schema<TlsCertificateConfiguration> =
  s.object<TlsCertificateConfiguration>(
    {
      certificateProviderType: s.optional(s.lazy(() => certificateProviderTypeSchema)),
      publicCertificateSecretArn: s.optional(s.string()),
      privateCertificateSecretArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
