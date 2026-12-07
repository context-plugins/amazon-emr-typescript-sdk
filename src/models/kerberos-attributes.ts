import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KerberosAttributes = {
  /**
   * The name of the Kerberos realm to which all nodes in a cluster belong. For example,
   * EC2.INTERNAL.
   */
  realm: string;
  /**
   * The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which
   * maintains Kerberos principals, password policies, and keytabs for the cluster.
   */
  kdcAdminPassword: string;
  /**
   * Required only when establishing a cross-realm trust with a KDC in a different realm. The
   * cross-realm principal password, which must be identical across realms.
   */
  crossRealmTrustPrincipalPassword?: string;
  /**
   * Required only when establishing a cross-realm trust with an Active Directory domain. A user
   * with sufficient privileges to join resources to the domain.
   */
  adDomainJoinUser?: string;
  /** The Active Directory password for ADDomainJoinUser. */
  adDomainJoinPassword?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kerberosAttributesSchema: Schema<KerberosAttributes> = s.object<KerberosAttributes>(
  {
    realm: s.string(),
    kdcAdminPassword: s.string(),
    crossRealmTrustPrincipalPassword: s.optional(s.string()),
    adDomainJoinUser: s.optional(s.string()),
    adDomainJoinPassword: s.optional(s.string()),
    _keysMap: {
      realm: "Realm",
      kdcAdminPassword: "KdcAdminPassword",
      crossRealmTrustPrincipalPassword: "CrossRealmTrustPrincipalPassword",
      adDomainJoinUser: "ADDomainJoinUser",
      adDomainJoinPassword: "ADDomainJoinPassword",
    },
  },
  { additionalProperties: s.json() },
);
