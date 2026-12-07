import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only when CustomAmiID is used. Specifies the type of updates that the Amazon Linux AMI
 * package repositories apply when an instance boots using the AMI.
 */
export const RepoUpgradeOnBoot = {
  Security: "SECURITY",
  None: "NONE",
} as const;
export type RepoUpgradeOnBoot = (typeof RepoUpgradeOnBoot)[keyof typeof RepoUpgradeOnBoot] | (string & {});

export const repoUpgradeOnBootSchema: EnumSchema<RepoUpgradeOnBoot> =
  s.enumOf<RepoUpgradeOnBoot>(RepoUpgradeOnBoot);
