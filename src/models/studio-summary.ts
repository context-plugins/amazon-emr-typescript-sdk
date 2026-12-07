import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authModeSchema, type AuthMode } from "./auth-mode.js";

export type StudioSummary = {
  /** The ID of the Amazon EMR Studio. */
  studioId?: string;
  /** The name of the Amazon EMR Studio. */
  name?: string;
  /** The ID of the Virtual Private Cloud (Amazon VPC) associated with the Amazon EMR Studio. */
  vpcId?: string;
  /** The detailed description of the Amazon EMR Studio. */
  description?: string;
  /** The unique access URL of the Amazon EMR Studio. */
  url?: string;
  /** Specifies whether the Studio authenticates users using IAM or IAM Identity Center. */
  authMode?: AuthMode;
  /** The time when the Amazon EMR Studio was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const studioSummarySchema: Schema<StudioSummary> = s.object<StudioSummary>(
  {
    studioId: s.optional(s.string()),
    name: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    description: s.optional(s.string()),
    url: s.optional(s.string()),
    authMode: s.optional(s.lazy(() => authModeSchema)),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      studioId: "StudioId",
      name: "Name",
      vpcId: "VpcId",
      description: "Description",
      url: "Url",
      authMode: "AuthMode",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
