import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The programmatic code for the state change reason. */
export const Code = {
  InternalError: "INTERNAL_ERROR",
  ValidationError: "VALIDATION_ERROR",
  InstanceFailure: "INSTANCE_FAILURE",
  InstanceFleetTimeout: "INSTANCE_FLEET_TIMEOUT",
  BootstrapFailure: "BOOTSTRAP_FAILURE",
  UserRequest: "USER_REQUEST",
  StepFailure: "STEP_FAILURE",
  AllStepsCompleted: "ALL_STEPS_COMPLETED",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
