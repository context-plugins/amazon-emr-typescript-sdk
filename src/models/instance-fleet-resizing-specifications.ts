import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onDemandResizingSpecificationSchema,
  type OnDemandResizingSpecification,
} from "./on-demand-resizing-specification.js";
import {
  spotResizingSpecificationSchema,
  type SpotResizingSpecification,
} from "./spot-resizing-specification.js";

export type InstanceFleetResizingSpecifications = {
  spotResizeSpecification?: SpotResizingSpecification;
  onDemandResizeSpecification?: OnDemandResizingSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetResizingSpecificationsSchema: Schema<InstanceFleetResizingSpecifications> =
  s.object<InstanceFleetResizingSpecifications>(
    {
      spotResizeSpecification: s.optional(s.lazy(() => spotResizingSpecificationSchema)),
      onDemandResizeSpecification: s.optional(s.lazy(() => onDemandResizingSpecificationSchema)),
      _keysMap: {
        spotResizeSpecification: "SpotResizeSpecification",
        onDemandResizeSpecification: "OnDemandResizeSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
