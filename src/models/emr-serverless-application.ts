import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoStartConfigSchema, type AutoStartConfig } from "./auto-start-config.js";
import { autoStopConfigSchema, type AutoStopConfig } from "./auto-stop-config.js";
import {
  diskEncryptionConfigurationSchema,
  type DiskEncryptionConfiguration,
} from "./disk-encryption-configuration.js";
import {
  emrServerlessConfigurationSchema,
  type EmrServerlessConfiguration,
} from "./emr-serverless-configuration.js";
import {
  emrServerlessIdentityCenterConfigurationSchema,
  type EmrServerlessIdentityCenterConfiguration,
} from "./emr-serverless-identity-center-configuration.js";
import {
  emrServerlessMonitoringConfigurationSchema,
  type EmrServerlessMonitoringConfiguration,
} from "./emr-serverless-monitoring-configuration.js";
import {
  emrServerlessSchedulerConfigurationSchema,
  type EmrServerlessSchedulerConfiguration,
} from "./emr-serverless-scheduler-configuration.js";
import { imageConfigurationSchema, type ImageConfiguration } from "./image-configuration.js";
import { initialCapacityConfigSchema, type InitialCapacityConfig } from "./initial-capacity-config.js";
import {
  interactiveConfigurationSchema,
  type InteractiveConfiguration,
} from "./interactive-configuration.js";
import {
  jobLevelCostAllocationConfigurationSchema,
  type JobLevelCostAllocationConfiguration,
} from "./job-level-cost-allocation-configuration.js";
import { maximumAllowedResourcesSchema, type MaximumAllowedResources } from "./maximum-allowed-resources.js";
import { networkConfigurationSchema, type NetworkConfiguration } from "./network-configuration.js";
import { workerTypeSpecificationSchema, type WorkerTypeSpecification } from "./worker-type-specification.js";

export type EmrServerlessApplication = {
  /** The ID of the application. */
  applicationId: string;
  /** The name of the application. */
  name?: string;
  /** The ARN of the application. */
  arn: string;
  /** The Amazon EMR release associated with the application. */
  releaseLabel: string;
  /** The type of application, such as Spark or Hive. */
  type: string;
  /** The state of the application. */
  state: string;
  /** The state details of the application. */
  stateDetails?: string;
  /** The initial capacity of the application. */
  initialCapacity?: Record<string, InitialCapacityConfig>;
  maximumCapacity?: MaximumAllowedResources;
  /** The date and time when the application run was created. */
  createdAt: Date;
  /** The date and time when the application run was last updated. */
  updatedAt: Date;
  /** The tags assigned to the application. */
  tags?: Record<string, string>;
  autoStartConfiguration?: AutoStartConfig;
  autoStopConfiguration?: AutoStopConfig;
  networkConfiguration?: NetworkConfiguration;
  /** The CPU architecture of an application. */
  architecture?: string;
  imageConfiguration?: ImageConfiguration;
  /** The specification applied to each worker type. */
  workerTypeSpecifications?: Record<string, WorkerTypeSpecification>;
  /**
   * The Configuration specifications of an application. Each configuration consists of a
   * classification and properties. You use this parameter when creating or updating an application.
   * To see the runtimeConfiguration object of an application, run the GetApplication API operation.
   */
  runtimeConfiguration?: EmrServerlessConfiguration[];
  monitoringConfiguration?: EmrServerlessMonitoringConfiguration;
  diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  interactiveConfiguration?: InteractiveConfiguration;
  schedulerConfiguration?: EmrServerlessSchedulerConfiguration;
  identityCenterConfiguration?: EmrServerlessIdentityCenterConfiguration;
  jobLevelCostAllocationConfiguration?: JobLevelCostAllocationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emrServerlessApplicationSchema: Schema<EmrServerlessApplication> =
  s.object<EmrServerlessApplication>(
    {
      applicationId: s.string(),
      name: s.optional(s.string()),
      arn: s.string(),
      releaseLabel: s.string(),
      type: s.string(),
      state: s.string(),
      stateDetails: s.optional(s.string()),
      initialCapacity: s.optional(
        s.record(
          s.string(),
          s.lazy(() => initialCapacityConfigSchema),
        ),
      ),
      maximumCapacity: s.optional(s.lazy(() => maximumAllowedResourcesSchema)),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      tags: s.optional(s.record(s.string(), s.string())),
      autoStartConfiguration: s.optional(s.lazy(() => autoStartConfigSchema)),
      autoStopConfiguration: s.optional(s.lazy(() => autoStopConfigSchema)),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      architecture: s.optional(s.string()),
      imageConfiguration: s.optional(s.lazy(() => imageConfigurationSchema)),
      workerTypeSpecifications: s.optional(
        s.record(
          s.string(),
          s.lazy(() => workerTypeSpecificationSchema),
        ),
      ),
      runtimeConfiguration: s.optional(s.array(s.lazy(() => emrServerlessConfigurationSchema))),
      monitoringConfiguration: s.optional(s.lazy(() => emrServerlessMonitoringConfigurationSchema)),
      diskEncryptionConfiguration: s.optional(s.lazy(() => diskEncryptionConfigurationSchema)),
      interactiveConfiguration: s.optional(s.lazy(() => interactiveConfigurationSchema)),
      schedulerConfiguration: s.optional(s.lazy(() => emrServerlessSchedulerConfigurationSchema)),
      identityCenterConfiguration: s.optional(s.lazy(() => emrServerlessIdentityCenterConfigurationSchema)),
      jobLevelCostAllocationConfiguration: s.optional(
        s.lazy(() => jobLevelCostAllocationConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
