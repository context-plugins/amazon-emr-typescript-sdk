import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emrServerlessApplicationSchema,
  type EmrServerlessApplication,
} from "./emr-serverless-application.js";

export type UpdateApplicationResponse = {
  application: EmrServerlessApplication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApplicationResponseSchema: Schema<UpdateApplicationResponse> =
  s.object<UpdateApplicationResponse>(
    {
      application: emrServerlessApplicationSchema,
    },
    { additionalProperties: s.json() },
  );
