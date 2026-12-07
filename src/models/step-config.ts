import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionOnFailureSchema, type ActionOnFailure } from "./action-on-failure.js";
import { hadoopJarStepConfigSchema, type HadoopJarStepConfig } from "./hadoop-jar-step-config.js";
import {
  stepMonitoringConfigurationSchema,
  type StepMonitoringConfiguration,
} from "./step-monitoring-configuration.js";

export type StepConfig = {
  /** The name of the step. */
  name: string;
  /**
   * The action to take when the step fails. Use one of the following values: TERMINATE_CLUSTER -
   * Shuts down the cluster. CANCEL_AND_WAIT - Cancels any pending steps and returns the cluster to
   * the WAITING state. CONTINUE - Continues to the next step in the queue. TERMINATE_JOB_FLOW -
   * Shuts down the cluster. TERMINATE_JOB_FLOW is provided for backward compatibility. We recommend
   * using TERMINATE_CLUSTER instead. If a cluster's StepConcurrencyLevel is greater than 1, do not
   * use AddJobFlowSteps to submit a step with this parameter set to CANCEL_AND_WAIT or
   * TERMINATE_CLUSTER. The step is not submitted a
   */
  actionOnFailure?: ActionOnFailure;
  hadoopJarStep: HadoopJarStepConfig;
  stepMonitoringConfiguration?: StepMonitoringConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepConfigSchema: Schema<StepConfig> = s.object<StepConfig>(
  {
    name: s.string(),
    actionOnFailure: s.optional(s.lazy(() => actionOnFailureSchema)),
    hadoopJarStep: hadoopJarStepConfigSchema,
    stepMonitoringConfiguration: s.optional(s.lazy(() => stepMonitoringConfigurationSchema)),
    _keysMap: {
      name: "Name",
      actionOnFailure: "ActionOnFailure",
      hadoopJarStep: "HadoopJarStep",
      stepMonitoringConfiguration: "StepMonitoringConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
