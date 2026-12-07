import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceFleetTypeListInstancesInputSchema,
  type InstanceFleetTypeListInstancesInput,
} from "./instance-fleet-type-list-instances-input.js";
import {
  instanceGroupTypeAmazonEmrOperationsApiSchema,
  type InstanceGroupTypeAmazonEmrOperationsApi,
} from "./instance-group-type-amazon-emr-operations-api.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";

export type ListInstancesInput = {
  /** The identifier of the cluster for which to list the instances. */
  clusterId: string;
  /** The identifier of the instance group for which to list the instances. */
  instanceGroupId?: string;
  /** The type of instance group for which to list the instances. */
  instanceGroupTypes?: InstanceGroupTypeAmazonEmrOperationsApi[];
  /** The unique identifier of the instance fleet. */
  instanceFleetId?: string;
  /** The node type of the instance fleet. For example MASTER, CORE, or TASK. */
  instanceFleetType?: InstanceFleetTypeListInstancesInput;
  /** A list of instance states that will filter the instances returned with this request. */
  instanceStates?: InstanceState[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesInputSchema: Schema<ListInstancesInput> = s.object<ListInstancesInput>(
  {
    clusterId: s.string(),
    instanceGroupId: s.optional(s.string()),
    instanceGroupTypes: s.optional(s.array(s.lazy(() => instanceGroupTypeAmazonEmrOperationsApiSchema))),
    instanceFleetId: s.optional(s.string()),
    instanceFleetType: s.optional(s.lazy(() => instanceFleetTypeListInstancesInputSchema)),
    instanceStates: s.optional(s.array(s.lazy(() => instanceStateSchema))),
    marker: s.optional(s.string()),
    _keysMap: {
      clusterId: "ClusterId",
      instanceGroupId: "InstanceGroupId",
      instanceGroupTypes: "InstanceGroupTypes",
      instanceFleetId: "InstanceFleetId",
      instanceFleetType: "InstanceFleetType",
      instanceStates: "InstanceStates",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
