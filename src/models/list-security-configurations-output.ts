import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityConfigurationSummarySchema,
  type SecurityConfigurationSummary,
} from "./security-configuration-summary.js";

export type ListSecurityConfigurationsOutput = {
  /** The creation date and time, and name, of each security configuration. */
  securityConfigurations?: SecurityConfigurationSummary[];
  /**
   * A pagination token that indicates the next set of results to retrieve. Include the marker in
   * the next ListSecurityConfiguration call to retrieve the next page of results, if required.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityConfigurationsOutputSchema: Schema<ListSecurityConfigurationsOutput> =
  s.object<ListSecurityConfigurationsOutput>(
    {
      securityConfigurations: s.optional(s.array(s.lazy(() => securityConfigurationSummarySchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        securityConfigurations: "SecurityConfigurations",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
