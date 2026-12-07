import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionMappingDetailSchema, type SessionMappingDetail } from "./session-mapping-detail.js";

export type GetStudioSessionMappingOutput = {
  sessionMapping?: SessionMappingDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStudioSessionMappingOutputSchema: Schema<GetStudioSessionMappingOutput> =
  s.object<GetStudioSessionMappingOutput>(
    {
      sessionMapping: s.optional(s.lazy(() => sessionMappingDetailSchema)),
      _keysMap: {
        sessionMapping: "SessionMapping",
      },
    },
    { additionalProperties: s.json() },
  );
