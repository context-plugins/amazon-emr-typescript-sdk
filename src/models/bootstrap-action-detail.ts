import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bootstrapActionConfigSchema, type BootstrapActionConfig } from "./bootstrap-action-config.js";

export type BootstrapActionDetail = {
  bootstrapActionConfig?: BootstrapActionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bootstrapActionDetailSchema: Schema<BootstrapActionDetail> = s.object<BootstrapActionDetail>(
  {
    bootstrapActionConfig: s.optional(s.lazy(() => bootstrapActionConfigSchema)),
    _keysMap: {
      bootstrapActionConfig: "BootstrapActionConfig",
    },
  },
  { additionalProperties: s.json() },
);
