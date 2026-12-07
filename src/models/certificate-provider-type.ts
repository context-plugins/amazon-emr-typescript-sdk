import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The TLS certificate type. Acceptable values: PEM or Custom. */
export const CertificateProviderType = {
  Pem: "PEM",
} as const;
export type CertificateProviderType =
  | (typeof CertificateProviderType)[keyof typeof CertificateProviderType]
  | (string & {});

export const certificateProviderTypeSchema: EnumSchema<CertificateProviderType> =
  s.enumOf<CertificateProviderType>(CertificateProviderType);
