import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schedulerConfigurationSchema, type SchedulerConfiguration } from "./scheduler-configuration.js";

export type VirtualclustersRequestUpdateVirtualCluster = {
  schedulerConfiguration?: SchedulerConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If this token matches a previous request, the service ignores the request,
   * but does not return an error.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualclustersRequestUpdateVirtualClusterSchema: Schema<VirtualclustersRequestUpdateVirtualCluster> =
  s.object<VirtualclustersRequestUpdateVirtualCluster>(
    {
      schedulerConfiguration: s.optional(s.lazy(() => schedulerConfigurationSchema)),
      clientToken: s.string(),
    },
    { additionalProperties: s.json() },
  );
