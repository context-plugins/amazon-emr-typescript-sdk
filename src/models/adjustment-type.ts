import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The way in which Amazon EC2 instances are added (if ScalingAdjustment is a positive number) or
 * terminated (if ScalingAdjustment is a negative number) each time the scaling activity is
 * triggered. CHANGE_IN_CAPACITY is the default. CHANGE_IN_CAPACITY indicates that the Amazon EC2
 * instance count increments or decrements by ScalingAdjustment, which should be expressed as an
 * integer. PERCENT_CHANGE_IN_CAPACITY indicates the instance count increments or decrements by the
 * percentage specified by ScalingAdjustment, which should be expressed as an integer. For example,
 * 20 indicates an increase in 20% i
 */
export const AdjustmentType = {
  ChangeInCapacity: "CHANGE_IN_CAPACITY",
  PercentChangeInCapacity: "PERCENT_CHANGE_IN_CAPACITY",
  ExactCapacity: "EXACT_CAPACITY",
} as const;
export type AdjustmentType = (typeof AdjustmentType)[keyof typeof AdjustmentType] | (string & {});

export const adjustmentTypeSchema: EnumSchema<AdjustmentType> = s.enumOf<AdjustmentType>(AdjustmentType);
