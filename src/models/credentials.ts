import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usernamePasswordSchema, type UsernamePassword } from "./username-password.js";

/** Exactly one member is set. */
export type Credentials = {
  usernamePassword?: UsernamePassword;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsSchema: Schema<Credentials> = s.object<Credentials>(
  {
    usernamePassword: s.optional(s.lazy(() => usernamePasswordSchema)),
    _keysMap: {
      usernamePassword: "UsernamePassword",
    },
  },
  { additionalProperties: s.json() },
);
