import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScalingConstraints = {
  /**
   * The lower boundary of Amazon EC2 instances in an instance group below which scaling activities
   * are not allowed to shrink. Scale-in activities will not terminate instances below this
   * boundary.
   */
  minCapacity: number;
  /**
   * The upper boundary of Amazon EC2 instances in an instance group beyond which scaling activities
   * are not allowed to grow. Scale-out activities will not add instances beyond this boundary.
   */
  maxCapacity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingConstraintsSchema: Schema<ScalingConstraints> = s.object<ScalingConstraints>(
  {
    minCapacity: s.int(),
    maxCapacity: s.int(),
    _keysMap: {
      minCapacity: "MinCapacity",
      maxCapacity: "MaxCapacity",
    },
  },
  { additionalProperties: s.json() },
);
