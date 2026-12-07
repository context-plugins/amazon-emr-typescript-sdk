import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies only when CustomAmiID is used. Specifies which updates from the Amazon Linux AMI package
 * repositories to apply automatically when the instance boots using the AMI. If omitted, the
 * default is SECURITY, which indicates that only security updates are applied. If NONE is
 * specified, no updates are applied, and all updates must be applied manually.
 */
export const RepoUpgradeOnBootRunJobFlowInput = {
  Security: "SECURITY",
  None: "NONE",
} as const;
export type RepoUpgradeOnBootRunJobFlowInput =
  | (typeof RepoUpgradeOnBootRunJobFlowInput)[keyof typeof RepoUpgradeOnBootRunJobFlowInput]
  | (string & {});

export const repoUpgradeOnBootRunJobFlowInputSchema: EnumSchema<RepoUpgradeOnBootRunJobFlowInput> =
  s.enumOf<RepoUpgradeOnBootRunJobFlowInput>(RepoUpgradeOnBootRunJobFlowInput);
