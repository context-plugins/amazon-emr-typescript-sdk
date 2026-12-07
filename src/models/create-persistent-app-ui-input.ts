import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emrContainersConfigSchema, type EmrContainersConfig } from "./emr-containers-config.js";
import { profilerTypeSchema, type ProfilerType } from "./profiler-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePersistentAppUiInput = {
  /** The unique Amazon Resource Name (ARN) of the target resource. */
  targetResourceArn: string;
  emrContainersConfig?: EmrContainersConfig;
  /** Tags for the persistent application user interface. */
  tags?: Tag[];
  /** The cross reference for the persistent application user interface. */
  xReferer?: string;
  /** The profiler type for the persistent application user interface. */
  profilerType?: ProfilerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPersistentAppUiInputSchema: Schema<CreatePersistentAppUiInput> =
  s.object<CreatePersistentAppUiInput>(
    {
      targetResourceArn: s.string(),
      emrContainersConfig: s.optional(s.lazy(() => emrContainersConfigSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      xReferer: s.optional(s.string()),
      profilerType: s.optional(s.lazy(() => profilerTypeSchema)),
      _keysMap: {
        targetResourceArn: "TargetResourceArn",
        emrContainersConfig: "EMRContainersConfig",
        tags: "Tags",
        xReferer: "XReferer",
        profilerType: "ProfilerType",
      },
    },
    { additionalProperties: s.json() },
  );
