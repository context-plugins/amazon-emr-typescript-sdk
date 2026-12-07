import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSupportedInstanceTypesInput = {
  /**
   * The Amazon EMR release label determines the versions of open-source application packages that
   * Amazon EMR has installed on the cluster. Release labels are in the format emr-x.x.x, where
   * x.x.x is an Amazon EMR release number such as emr-6.10.0. For more information about Amazon EMR
   * releases and their included application versions and features, see the Amazon EMR Release Guide
   * .
   */
  releaseLabel: string;
  /** The pagination token that marks the next set of results to retrieve. */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSupportedInstanceTypesInputSchema: Schema<ListSupportedInstanceTypesInput> =
  s.object<ListSupportedInstanceTypesInput>(
    {
      releaseLabel: s.string(),
      marker: s.optional(s.string()),
      _keysMap: {
        releaseLabel: "ReleaseLabel",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
