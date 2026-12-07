import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsernamePassword = {
  /**
   * The username associated with the temporary credentials that you use to connect to cluster
   * endpoints.
   */
  username?: string;
  /**
   * The password associated with the temporary credentials that you use to connect to cluster
   * endpoints.
   */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usernamePasswordSchema: Schema<UsernamePassword> = s.object<UsernamePassword>(
  {
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    _keysMap: {
      username: "Username",
      password: "Password",
    },
  },
  { additionalProperties: s.json() },
);
