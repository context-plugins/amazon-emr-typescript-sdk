import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scriptBootstrapActionConfigSchema,
  type ScriptBootstrapActionConfig,
} from "./script-bootstrap-action-config.js";

export type BootstrapActionConfig = {
  /** The name of the bootstrap action. */
  name: string;
  scriptBootstrapAction: ScriptBootstrapActionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bootstrapActionConfigSchema: Schema<BootstrapActionConfig> = s.object<BootstrapActionConfig>(
  {
    name: s.string(),
    scriptBootstrapAction: scriptBootstrapActionConfigSchema,
    _keysMap: {
      name: "Name",
      scriptBootstrapAction: "ScriptBootstrapAction",
    },
  },
  { additionalProperties: s.json() },
);
