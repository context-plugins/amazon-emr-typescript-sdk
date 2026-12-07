import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchAlarmDefinitionSchema,
  type CloudWatchAlarmDefinition,
} from "./cloud-watch-alarm-definition.js";

export type ScalingTrigger = {
  cloudWatchAlarmDefinition: CloudWatchAlarmDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingTriggerSchema: Schema<ScalingTrigger> = s.object<ScalingTrigger>(
  {
    cloudWatchAlarmDefinition: cloudWatchAlarmDefinitionSchema,
    _keysMap: {
      cloudWatchAlarmDefinition: "CloudWatchAlarmDefinition",
    },
  },
  { additionalProperties: s.json() },
);
