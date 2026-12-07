import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePersistentAppUiInput = {
  /** The identifier for the persistent application user interface. */
  persistentAppUiId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePersistentAppUiInputSchema: Schema<DescribePersistentAppUiInput> =
  s.object<DescribePersistentAppUiInput>(
    {
      persistentAppUiId: s.string(),
      _keysMap: {
        persistentAppUiId: "PersistentAppUIId",
      },
    },
    { additionalProperties: s.json() },
  );
