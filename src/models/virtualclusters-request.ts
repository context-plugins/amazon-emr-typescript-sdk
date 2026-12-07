import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerProviderSchema, type ContainerProvider } from "./container-provider.js";
import { schedulerConfigurationSchema, type SchedulerConfiguration } from "./scheduler-configuration.js";

export type VirtualclustersRequest = {
  /** The specified name of the virtual cluster. */
  name: string;
  containerProvider: ContainerProvider;
  /** The client token of the virtual cluster. */
  clientToken: string;
  /** The tags assigned to the virtual cluster. */
  tags?: Record<string, string>;
  /** The ID of the security configuration. */
  securityConfigurationId?: string;
  /** Indicates whether the virtual cluster has session support enabled. */
  sessionEnabled?: boolean;
  schedulerConfiguration?: SchedulerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualclustersRequestSchema: Schema<VirtualclustersRequest> = s.object<VirtualclustersRequest>(
  {
    name: s.string(),
    containerProvider: containerProviderSchema,
    clientToken: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    securityConfigurationId: s.optional(s.string()),
    sessionEnabled: s.optional(s.boolean()),
    schedulerConfiguration: s.optional(s.lazy(() => schedulerConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
