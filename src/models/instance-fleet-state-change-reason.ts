import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonEmrInstanceFleetApiSchema,
  type CodeAmazonEmrInstanceFleetApi,
} from "./code-amazon-emr-instance-fleet-api.js";

export type InstanceFleetStateChangeReason = {
  /** A code corresponding to the reason the state change occurred. */
  code?: CodeAmazonEmrInstanceFleetApi;
  /** An explanatory message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceFleetStateChangeReasonSchema: Schema<InstanceFleetStateChangeReason> =
  s.object<InstanceFleetStateChangeReason>(
    {
      code: s.optional(s.lazy(() => codeAmazonEmrInstanceFleetApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
