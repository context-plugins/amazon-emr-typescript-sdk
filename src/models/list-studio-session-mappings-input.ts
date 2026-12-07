import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  identityTypeListStudioSessionMappingsInputSchema,
  type IdentityTypeListStudioSessionMappingsInput,
} from "./identity-type-list-studio-session-mappings-input.js";

export type ListStudioSessionMappingsInput = {
  /** The ID of the Amazon EMR Studio. */
  studioId?: string;
  /**
   * Specifies whether to return session mappings for users or groups. If not specified, the results
   * include session mapping details for both users and groups.
   */
  identityType?: IdentityTypeListStudioSessionMappingsInput;
  /** The pagination token that indicates the set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStudioSessionMappingsInputSchema: Schema<ListStudioSessionMappingsInput> =
  s.object<ListStudioSessionMappingsInput>(
    {
      studioId: s.optional(s.string()),
      identityType: s.optional(s.lazy(() => identityTypeListStudioSessionMappingsInputSchema)),
      marker: s.optional(s.string()),
      _keysMap: {
        studioId: "StudioId",
        identityType: "IdentityType",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
