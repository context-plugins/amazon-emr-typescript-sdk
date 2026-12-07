import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepConfigSchema, type StepConfig } from "./step-config.js";
import {
  stepExecutionStatusDetailSchema,
  type StepExecutionStatusDetail,
} from "./step-execution-status-detail.js";

export type StepDetail = {
  stepConfig: StepConfig;
  executionStatusDetail: StepExecutionStatusDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepDetailSchema: Schema<StepDetail> = s.object<StepDetail>(
  {
    stepConfig: stepConfigSchema,
    executionStatusDetail: stepExecutionStatusDetailSchema,
    _keysMap: {
      stepConfig: "StepConfig",
      executionStatusDetail: "ExecutionStatusDetail",
    },
  },
  { additionalProperties: s.json() },
);
