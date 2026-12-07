import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eksInfoSchema, type EksInfo } from "./eks-info.js";

/** Exactly one member is set. */
export type ContainerInfo = {
  eksInfo?: EksInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerInfoSchema: Schema<ContainerInfo> = s.object<ContainerInfo>(
  {
    eksInfo: s.optional(s.lazy(() => eksInfoSchema)),
  },
  { additionalProperties: s.json() },
);
