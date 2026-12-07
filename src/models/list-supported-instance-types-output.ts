import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedInstanceTypeSchema, type SupportedInstanceType } from "./supported-instance-type.js";

export type ListSupportedInstanceTypesOutput = {
  /**
   * The list of instance types that the release specified in
   * ListSupportedInstanceTypesInput$ReleaseLabel supports, filtered by Amazon Web Services Region.
   */
  supportedInstanceTypes?: SupportedInstanceType[];
  /** The pagination token that marks the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSupportedInstanceTypesOutputSchema: Schema<ListSupportedInstanceTypesOutput> =
  s.object<ListSupportedInstanceTypesOutput>(
    {
      supportedInstanceTypes: s.optional(s.array(s.lazy(() => supportedInstanceTypeSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        supportedInstanceTypes: "SupportedInstanceTypes",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
