import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { configurationOverridesSchema, type ConfigurationOverrides } from "./configuration-overrides.js";
import { failureReasonSchema, type FailureReason } from "./failure-reason.js";
import {
  stateAmazonEmrEndpointsApiSchema,
  type StateAmazonEmrEndpointsApi,
} from "./state-amazon-emr-endpoints-api.js";

export type Endpoint = {
  /** The ID of the endpoint. */
  id?: string;
  /** The name of the endpoint. */
  name?: string;
  /** The ARN of the endpoint. */
  arn?: string;
  /** The ID of the endpoint's virtual cluster. */
  virtualClusterId?: string;
  /** The type of the endpoint. */
  type?: string;
  /** The state of the endpoint. */
  state?: StateAmazonEmrEndpointsApi;
  /** The EMR release version to be used for the endpoint. */
  releaseLabel?: string;
  /** The execution role ARN of the endpoint. */
  executionRoleArn?: string;
  /**
   * The certificate ARN of the endpoint. This field is under deprecation and will be removed in
   * future.
   */
  certificateArn?: string;
  certificateAuthority?: Certificate;
  configurationOverrides?: ConfigurationOverrides;
  /** The server URL of the endpoint. */
  serverUrl?: string;
  /** The authentication proxy URL of the endpoint. */
  authProxyUrl?: string;
  /** The date and time when the endpoint was created. */
  createdAt?: Date;
  /** The security group configuration of the endpoint. */
  securityGroup?: string;
  /** The subnet IDs of the endpoint. */
  subnetIds?: string[];
  /** Additional details of the endpoint state. */
  stateDetails?: string;
  /** The reasons why the endpoint has failed. */
  failureReason?: FailureReason;
  /** The tags of the endpoint. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    virtualClusterId: s.optional(s.string()),
    type: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonEmrEndpointsApiSchema)),
    releaseLabel: s.optional(s.string()),
    executionRoleArn: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    certificateAuthority: s.optional(s.lazy(() => certificateSchema)),
    configurationOverrides: s.optional(s.lazy(() => configurationOverridesSchema)),
    serverUrl: s.optional(s.string()),
    authProxyUrl: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    securityGroup: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    stateDetails: s.optional(s.string()),
    failureReason: s.optional(s.lazy(() => failureReasonSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
