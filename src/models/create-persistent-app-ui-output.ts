import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePersistentAppUiOutput = {
  /** The persistent application user interface identifier. */
  persistentAppUiId?: string;
  /**
   * Represents if the EMR on EC2 cluster that the persisent application user interface is created
   * for is a runtime role enabled cluster or not.
   */
  runtimeRoleEnabledCluster?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPersistentAppUiOutputSchema: Schema<CreatePersistentAppUiOutput> =
  s.object<CreatePersistentAppUiOutput>(
    {
      persistentAppUiId: s.optional(s.string()),
      runtimeRoleEnabledCluster: s.optional(s.boolean()),
      _keysMap: {
        persistentAppUiId: "PersistentAppUIId",
        runtimeRoleEnabledCluster: "RuntimeRoleEnabledCluster",
      },
    },
    { additionalProperties: s.json() },
  );
