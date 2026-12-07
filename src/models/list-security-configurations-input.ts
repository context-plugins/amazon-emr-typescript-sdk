import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSecurityConfigurationsInput = {
  /** The pagination token that indicates the set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityConfigurationsInputSchema: Schema<ListSecurityConfigurationsInput> =
  s.object<ListSecurityConfigurationsInput>(
    {
      marker: s.optional(s.string()),
      _keysMap: {
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
