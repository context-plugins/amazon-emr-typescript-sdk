import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commandSchema, type Command } from "./command.js";

export type ListBootstrapActionsOutput = {
  /** The bootstrap actions associated with the cluster. */
  bootstrapActions?: Command[];
  /** The pagination token that indicates the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBootstrapActionsOutputSchema: Schema<ListBootstrapActionsOutput> =
  s.object<ListBootstrapActionsOutput>(
    {
      bootstrapActions: s.optional(s.array(s.lazy(() => commandSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        bootstrapActions: "BootstrapActions",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
