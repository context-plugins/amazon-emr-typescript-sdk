import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerInfoSchema, type ContainerInfo } from "./container-info.js";

export type ContainerProvider = {
  /**
   * The type of the container provider. Amazon EKS is the only supported type as of now.
   *
   * @default "EKS"
   */
  type?: "EKS";
  /** The ID of the container cluster. */
  id: string;
  /** Exactly one member is set. */
  info?: ContainerInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerProviderSchema: Schema<ContainerProvider> = s.object<ContainerProvider>(
  {
    type: s.defaulted(s.literal("EKS"), "EKS"),
    id: s.string(),
    info: s.optional(s.lazy(() => containerInfoSchema)),
  },
  { additionalProperties: s.json() },
);
