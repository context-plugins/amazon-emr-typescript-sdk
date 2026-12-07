import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportedInstanceType = {
  /** The Amazon EC2 instance type, for example m5.xlarge, of the SupportedInstanceType. */
  type?: string;
  /**
   * The amount of memory that is available to Amazon EMR from the SupportedInstanceType. The kernel
   * and hypervisor software consume some memory, so this value might be lower than the overall
   * memory for the instance type.
   */
  memoryGb?: number;
  /**
   * StorageGB represents the storage capacity of the SupportedInstanceType. This value is 0 for
   * Amazon EBS-only instance types.
   */
  storageGb?: number;
  /** The number of vCPUs available for the SupportedInstanceType. */
  vcpu?: number;
  /** Indicates whether the SupportedInstanceType only supports 64-bit architecture. */
  is64BitsOnly?: boolean;
  /** The Amazon EC2 family and generation for the SupportedInstanceType. */
  instanceFamilyId?: string;
  /** Indicates whether the SupportedInstanceType supports Amazon EBS optimization. */
  ebsOptimizedAvailable?: boolean;
  /** Indicates whether the SupportedInstanceType uses Amazon EBS optimization by default. */
  ebsOptimizedByDefault?: boolean;
  /**
   * Number of disks for the SupportedInstanceType. This value is 0 for Amazon EBS-only instance
   * types.
   */
  numberOfDisks?: number;
  /** Indicates whether the SupportedInstanceType only supports Amazon EBS. */
  ebsStorageOnly?: boolean;
  /** The CPU architecture, for example X86_64 or AARCH64. */
  architecture?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedInstanceTypeSchema: Schema<SupportedInstanceType> = s.object<SupportedInstanceType>(
  {
    type: s.optional(s.string()),
    memoryGb: s.optional(s.float64()),
    storageGb: s.optional(s.int()),
    vcpu: s.optional(s.int()),
    is64BitsOnly: s.optional(s.boolean()),
    instanceFamilyId: s.optional(s.string()),
    ebsOptimizedAvailable: s.optional(s.boolean()),
    ebsOptimizedByDefault: s.optional(s.boolean()),
    numberOfDisks: s.optional(s.int()),
    ebsStorageOnly: s.optional(s.boolean()),
    architecture: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      memoryGb: "MemoryGB",
      storageGb: "StorageGB",
      vcpu: "VCPU",
      is64BitsOnly: "Is64BitsOnly",
      instanceFamilyId: "InstanceFamilyId",
      ebsOptimizedAvailable: "EbsOptimizedAvailable",
      ebsOptimizedByDefault: "EbsOptimizedByDefault",
      numberOfDisks: "NumberOfDisks",
      ebsStorageOnly: "EbsStorageOnly",
      architecture: "Architecture",
    },
  },
  { additionalProperties: s.json() },
);
