import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContainerProviderType = {
  Eks: "EKS",
} as const;
export type ContainerProviderType =
  | (typeof ContainerProviderType)[keyof typeof ContainerProviderType]
  | (string & {});

export const containerProviderTypeSchema: EnumSchema<ContainerProviderType> =
  s.enumOf<ContainerProviderType>(ContainerProviderType);
