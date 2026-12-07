import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerProviderSchema, type ContainerProvider } from "./container-provider.js";
import { schedulerConfigurationSchema, type SchedulerConfiguration } from "./scheduler-configuration.js";
import { schedulerStatusSchema, type SchedulerStatus } from "./scheduler-status.js";
import {
  stateAmazonEmrVirtualClustersApiSchema,
  type StateAmazonEmrVirtualClustersApi,
} from "./state-amazon-emr-virtual-clusters-api.js";

export type VirtualCluster = {
  /** The ID of the virtual cluster. */
  id?: string;
  /** The name of the virtual cluster. */
  name?: string;
  /** The ARN of the virtual cluster. */
  arn?: string;
  /** The state of the virtual cluster. */
  state?: StateAmazonEmrVirtualClustersApi;
  containerProvider?: ContainerProvider;
  /** The date and time when the virtual cluster is created. */
  createdAt?: Date;
  /** The assigned tags of the virtual cluster. */
  tags?: Record<string, string>;
  /** The ID of the security configuration. */
  securityConfigurationId?: string;
  /** Specifies whether the virtual cluster has session support enabled. */
  sessionEnabled?: boolean;
  schedulerConfiguration?: SchedulerConfiguration;
  schedulerStatus?: SchedulerStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualClusterSchema: Schema<VirtualCluster> = s.object<VirtualCluster>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEmrVirtualClustersApiSchema)),
    containerProvider: s.optional(s.lazy(() => containerProviderSchema)),
    createdAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    securityConfigurationId: s.optional(s.string()),
    sessionEnabled: s.optional(s.boolean()),
    schedulerConfiguration: s.optional(s.lazy(() => schedulerConfigurationSchema)),
    schedulerStatus: s.optional(s.lazy(() => schedulerStatusSchema)),
  },
  { additionalProperties: s.json() },
);
