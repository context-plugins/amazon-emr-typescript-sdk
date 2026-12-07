import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the instance's Capacity Reservation preferences. Possible preferences include: open -
 * The instance can run in any open Capacity Reservation that has matching attributes (instance
 * type, platform, Availability Zone). none - The instance avoids running in a Capacity Reservation
 * even if one is available. The instance runs as an On-Demand Instance.
 */
export const CapacityReservationPreference = {
  Open: "open",
  None: "none",
} as const;
export type CapacityReservationPreference =
  | (typeof CapacityReservationPreference)[keyof typeof CapacityReservationPreference]
  | (string & {});

export const capacityReservationPreferenceSchema: EnumSchema<CapacityReservationPreference> =
  s.enumOf<CapacityReservationPreference>(CapacityReservationPreference);
