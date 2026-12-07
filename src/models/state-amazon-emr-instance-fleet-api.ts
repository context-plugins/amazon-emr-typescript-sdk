import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A code representing the instance fleet status. PROVISIONING—The instance fleet is provisioning
 * Amazon EC2 resources and is not yet ready to run jobs. BOOTSTRAPPING—Amazon EC2 instances and
 * other resources have been provisioned and the bootstrap actions specified for the instances are
 * underway. RUNNING—Amazon EC2 instances and other resources are running. They are either executing
 * jobs or waiting to execute jobs. RESIZING—A resize operation is underway. Amazon EC2 instances
 * are either being added or removed. SUSPENDED—A resize operation could not complete. Existing
 * Amazon EC2 instances are runn
 */
export const StateAmazonEmrInstanceFleetApi = {
  Provisioning: "PROVISIONING",
  Bootstrapping: "BOOTSTRAPPING",
  Running: "RUNNING",
  Resizing: "RESIZING",
  Reconfiguring: "RECONFIGURING",
  Suspended: "SUSPENDED",
  Terminating: "TERMINATING",
  Terminated: "TERMINATED",
} as const;
export type StateAmazonEmrInstanceFleetApi =
  | (typeof StateAmazonEmrInstanceFleetApi)[keyof typeof StateAmazonEmrInstanceFleetApi]
  | (string & {});

export const stateAmazonEmrInstanceFleetApiSchema: EnumSchema<StateAmazonEmrInstanceFleetApi> =
  s.enumOf<StateAmazonEmrInstanceFleetApi>(StateAmazonEmrInstanceFleetApi);
