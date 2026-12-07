import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourceDashboardResponse = {
  /**
   * A URL to the resource dashboard. For an active resource, this URL opens the live application
   * UI. For a terminated resource, this URL opens the persistent application UI. This value is not
   * included in the response if the URL is not available.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceDashboardResponseSchema: Schema<GetResourceDashboardResponse> =
  s.object<GetResourceDashboardResponse>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
