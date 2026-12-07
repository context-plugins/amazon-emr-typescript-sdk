import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onDemandProvisioningSpecificationSchema,
  type OnDemandProvisioningSpecification,
} from "./on-demand-provisioning-specification.js";
import {
  spotProvisioningSpecificationSchema,
  type SpotProvisioningSpecification,
} from "./spot-provisioning-specification.js";

export type InstanceFleetProvisioningSpecifications = {
  spotSpecification?: SpotProvisioningSpecification;
  onDemandSpecification?: OnDemandProvisioningSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetProvisioningSpecificationsSchema: Schema<InstanceFleetProvisioningSpecifications> =
  s.object<InstanceFleetProvisioningSpecifications>(
    {
      spotSpecification: s.optional(s.lazy(() => spotProvisioningSpecificationSchema)),
      onDemandSpecification: s.optional(s.lazy(() => onDemandProvisioningSpecificationSchema)),
      _keysMap: {
        spotSpecification: "SpotSpecification",
        onDemandSpecification: "OnDemandSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
