import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osReleaseSchema, type OsRelease } from "./os-release.js";
import { simplifiedApplicationSchema, type SimplifiedApplication } from "./simplified-application.js";

export type DescribeReleaseLabelOutput = {
  /** The target release label described in the response. */
  releaseLabel?: string;
  /**
   * The list of applications available for the target release label. Name is the name of the
   * application. Version is the concise version of the application.
   */
  applications?: SimplifiedApplication[];
  /** The pagination token. Reserved for future use. Currently set to null. */
  nextToken?: string;
  /**
   * The list of available Amazon Linux release versions for an Amazon EMR release. Contains a Label
   * field that is formatted as shown in Amazon Linux 2 Release Notes . For example, 2.0.20220218.1.
   */
  availableOsReleases?: OsRelease[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReleaseLabelOutputSchema: Schema<DescribeReleaseLabelOutput> =
  s.object<DescribeReleaseLabelOutput>(
    {
      releaseLabel: s.optional(s.string()),
      applications: s.optional(s.array(s.lazy(() => simplifiedApplicationSchema))),
      nextToken: s.optional(s.string()),
      availableOsReleases: s.optional(s.array(s.lazy(() => osReleaseSchema))),
      _keysMap: {
        releaseLabel: "ReleaseLabel",
        applications: "Applications",
        nextToken: "NextToken",
        availableOsReleases: "AvailableOSReleases",
      },
    },
    { additionalProperties: s.json() },
  );
