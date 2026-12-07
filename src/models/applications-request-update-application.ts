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
  emrServerlessMonitoringConfigurationSchema,
  type EmrServerlessMonitoringConfiguration,
} from "./emr-serverless-monitoring-configuration.js";
import {
  emrServerlessSchedulerConfigurationSchema,
  type EmrServerlessSchedulerConfiguration,
} from "./emr-serverless-scheduler-configuration.js";
import {
  identityCenterConfigurationInputSchema,
  type IdentityCenterConfigurationInput,
} from "./identity-center-configuration-input.js";
import { imageConfigurationInputSchema, type ImageConfigurationInput } from "./image-configuration-input.js";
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
import {
  workerTypeSpecificationInputSchema,
  type WorkerTypeSpecificationInput,
} from "./worker-type-specification-input.js";

export type ApplicationsRequestUpdateApplication = {
  /**
   * The client idempotency token of the application to update. Its value must be unique for each
   * request.
   */
  clientToken: string;
  /** The capacity to initialize when the application is updated. */
  initialCapacity?: Record<string, InitialCapacityConfig>;
  maximumCapacity?: MaximumAllowedResources;
  autoStartConfiguration?: AutoStartConfig;
  autoStopConfiguration?: AutoStopConfig;
  networkConfiguration?: NetworkConfiguration;
  /** The CPU architecture of an application. */
  architecture?: string;
  imageConfiguration?: ImageConfigurationInput;
  /**
   * The key-value pairs that specify worker type to WorkerTypeSpecificationInput. This parameter
   * must contain all valid worker types for a Spark or Hive application. Valid worker types include
   * Driver and Executor for Spark applications and HiveDriver and TezTask for Hive applications.
   * You can either set image details in this parameter for each worker type, or in
   * imageConfiguration for all worker types.
   */
  workerTypeSpecifications?: Record<string, WorkerTypeSpecificationInput>;
  interactiveConfiguration?: InteractiveConfiguration;
  /**
   * The Amazon EMR release label for the application. You can change the release label to use a
   * different release of Amazon EMR.
   */
  releaseLabel?: string;
  /**
   * The Configuration specifications to use when updating an application. Each configuration
   * consists of a classification and properties. This configuration is applied across all the job
   * runs submitted under the application.
   */
  runtimeConfiguration?: EmrServerlessConfiguration[];
  monitoringConfiguration?: EmrServerlessMonitoringConfiguration;
  diskEncryptionConfiguration?: DiskEncryptionConfiguration;
  schedulerConfiguration?: EmrServerlessSchedulerConfiguration;
  identityCenterConfiguration?: IdentityCenterConfigurationInput;
  jobLevelCostAllocationConfiguration?: JobLevelCostAllocationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestUpdateApplicationSchema: Schema<ApplicationsRequestUpdateApplication> =
  s.object<ApplicationsRequestUpdateApplication>(
    {
      clientToken: s.string(),
      initialCapacity: s.optional(
        s.record(
          s.string(),
          s.lazy(() => initialCapacityConfigSchema),
        ),
      ),
      maximumCapacity: s.optional(s.lazy(() => maximumAllowedResourcesSchema)),
      autoStartConfiguration: s.optional(s.lazy(() => autoStartConfigSchema)),
      autoStopConfiguration: s.optional(s.lazy(() => autoStopConfigSchema)),
      networkConfiguration: s.optional(s.lazy(() => networkConfigurationSchema)),
      architecture: s.optional(s.string()),
      imageConfiguration: s.optional(s.lazy(() => imageConfigurationInputSchema)),
      workerTypeSpecifications: s.optional(
        s.record(
          s.string(),
          s.lazy(() => workerTypeSpecificationInputSchema),
        ),
      ),
      interactiveConfiguration: s.optional(s.lazy(() => interactiveConfigurationSchema)),
      releaseLabel: s.optional(s.string()),
      runtimeConfiguration: s.optional(s.array(s.lazy(() => emrServerlessConfigurationSchema))),
      monitoringConfiguration: s.optional(s.lazy(() => emrServerlessMonitoringConfigurationSchema)),
      diskEncryptionConfiguration: s.optional(s.lazy(() => diskEncryptionConfigurationSchema)),
      schedulerConfiguration: s.optional(s.lazy(() => emrServerlessSchedulerConfigurationSchema)),
      identityCenterConfiguration: s.optional(s.lazy(() => identityCenterConfigurationInputSchema)),
      jobLevelCostAllocationConfiguration: s.optional(
        s.lazy(() => jobLevelCostAllocationConfigurationSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
