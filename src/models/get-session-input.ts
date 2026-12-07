import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSessionInput = {
  /** The ID of the cluster that the session belongs to. */
  clusterId: string;
  /** The ID of the session. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionInputSchema: Schema<GetSessionInput> = s.object<GetSessionInput>(
  {
    clusterId: s.string(),
    sessionId: s.string(),
    _keysMap: {
      clusterId: "ClusterId",
      sessionId: "SessionId",
    },
  },
  { additionalProperties: s.json() },
);
