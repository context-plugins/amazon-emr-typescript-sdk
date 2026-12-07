import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emrServerlessSessionSchema, type EmrServerlessSession } from "./emr-serverless-session.js";

export type GetSessionResponse = {
  session: EmrServerlessSession;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionResponseSchema: Schema<GetSessionResponse> = s.object<GetSessionResponse>(
  {
    session: emrServerlessSessionSchema,
  },
  { additionalProperties: s.json() },
);
