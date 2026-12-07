import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Monitoring configurations for the persistent application UI. */
export const PersistentAppUi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type PersistentAppUi = (typeof PersistentAppUi)[keyof typeof PersistentAppUi] | (string & {});

export const persistentAppUiSchema: EnumSchema<PersistentAppUi> = s.enumOf<PersistentAppUi>(PersistentAppUi);
