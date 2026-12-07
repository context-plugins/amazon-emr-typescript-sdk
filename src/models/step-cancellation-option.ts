import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The option to choose to cancel RUNNING steps. By default, the value is SEND_INTERRUPT. */
export const StepCancellationOption = {
  SendInterrupt: "SEND_INTERRUPT",
  TerminateProcess: "TERMINATE_PROCESS",
} as const;
export type StepCancellationOption =
  | (typeof StepCancellationOption)[keyof typeof StepCancellationOption]
  | (string & {});

export const stepCancellationOptionSchema: EnumSchema<StepCancellationOption> =
  s.enumOf<StepCancellationOption>(StepCancellationOption);
