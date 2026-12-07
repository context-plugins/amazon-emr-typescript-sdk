import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { unitSchema, type Unit } from "./unit.js";

export type CloudWatchAlarmDefinition = {
  /**
   * Determines how the metric specified by MetricName is compared to the value specified by
   * Threshold.
   */
  comparisonOperator: ComparisonOperator;
  /**
   * The number of periods, in five-minute increments, during which the alarm condition must exist
   * before the alarm triggers automatic scaling activity. The default value is 1.
   */
  evaluationPeriods?: number;
  /** The name of the CloudWatch metric that is watched to determine an alarm condition. */
  metricName: string;
  /** The namespace for the CloudWatch metric. The default is AWS/ElasticMapReduce. */
  namespace?: string;
  /**
   * The period, in seconds, over which the statistic is applied. CloudWatch metrics for Amazon EMR
   * are emitted every five minutes (300 seconds), so if you specify a CloudWatch metric, specify
   * 300.
   */
  period: number;
  /** The statistic to apply to the metric associated with the alarm. The default is AVERAGE. */
  statistic?: Statistic;
  /** The value against which the specified statistic is compared. */
  threshold: number;
  /**
   * The unit of measure associated with the CloudWatch metric being watched. The value specified
   * for Unit must correspond to the units specified in the CloudWatch metric.
   */
  unit?: Unit;
  /** A CloudWatch metric dimension. */
  dimensions?: MetricDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchAlarmDefinitionSchema: Schema<CloudWatchAlarmDefinition> =
  s.object<CloudWatchAlarmDefinition>(
    {
      comparisonOperator: comparisonOperatorSchema,
      evaluationPeriods: s.optional(s.int()),
      metricName: s.string(),
      namespace: s.optional(s.string()),
      period: s.int(),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      threshold: s.float64(),
      unit: s.optional(s.lazy(() => unitSchema)),
      dimensions: s.optional(s.array(s.lazy(() => metricDimensionSchema))),
      _keysMap: {
        comparisonOperator: "ComparisonOperator",
        evaluationPeriods: "EvaluationPeriods",
        metricName: "MetricName",
        namespace: "Namespace",
        period: "Period",
        statistic: "Statistic",
        threshold: "Threshold",
        unit: "Unit",
        dimensions: "Dimensions",
      },
    },
    { additionalProperties: s.json() },
  );
