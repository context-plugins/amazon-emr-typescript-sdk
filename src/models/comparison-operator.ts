import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how the metric specified by MetricName is compared to the value specified by
 * Threshold.
 */
export const ComparisonOperator = {
  GreaterThanOrEqual: "GREATER_THAN_OR_EQUAL",
  GreaterThan: "GREATER_THAN",
  LessThan: "LESS_THAN",
  LessThanOrEqual: "LESS_THAN_OR_EQUAL",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
