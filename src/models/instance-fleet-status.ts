import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFleetStateChangeReasonSchema,
  type InstanceFleetStateChangeReason,
} from "./instance-fleet-state-change-reason.js";
import { instanceFleetTimelineSchema, type InstanceFleetTimeline } from "./instance-fleet-timeline.js";
import {
  stateAmazonEmrInstanceFleetApiSchema,
  type StateAmazonEmrInstanceFleetApi,
} from "./state-amazon-emr-instance-fleet-api.js";

export type InstanceFleetStatus = {
  /**
   * A code representing the instance fleet status. PROVISIONING—The instance fleet is provisioning
   * Amazon EC2 resources and is not yet ready to run jobs. BOOTSTRAPPING—Amazon EC2 instances and
   * other resources have been provisioned and the bootstrap actions specified for the instances are
   * underway. RUNNING—Amazon EC2 instances and other resources are running. They are either
   * executing jobs or waiting to execute jobs. RESIZING—A resize operation is underway. Amazon EC2
   * instances are either being added or removed. SUSPENDED—A resize operation could not complete.
   * Existing Amazon EC2 instances are runn
   */
  state?: StateAmazonEmrInstanceFleetApi;
  stateChangeReason?: InstanceFleetStateChangeReason;
  timeline?: InstanceFleetTimeline;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetStatusSchema: Schema<InstanceFleetStatus> = s.object<InstanceFleetStatus>(
  {
    state: s.optional(s.lazy(() => stateAmazonEmrInstanceFleetApiSchema)),
    stateChangeReason: s.optional(s.lazy(() => instanceFleetStateChangeReasonSchema)),
    timeline: s.optional(s.lazy(() => instanceFleetTimelineSchema)),
    _keysMap: {
      state: "State",
      stateChangeReason: "StateChangeReason",
      timeline: "Timeline",
    },
  },
  { additionalProperties: s.json() },
);
