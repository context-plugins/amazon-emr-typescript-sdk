import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionSchema, type Session } from "./session.js";

export type GetSessionOutput = {
  session: Session;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionOutputSchema: Schema<GetSessionOutput> = s.object<GetSessionOutput>(
  {
    session: sessionSchema,
    _keysMap: {
      session: "Session",
    },
  },
  { additionalProperties: s.json() },
);
