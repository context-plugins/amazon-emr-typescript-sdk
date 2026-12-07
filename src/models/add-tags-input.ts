import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsInput = {
  /**
   * The Amazon EMR resource identifier to which tags will be added. For example, a cluster
   * identifier or an Amazon EMR Studio ID.
   */
  resourceId: string;
  /**
   * A list of tags to associate with a resource. Tags are user-defined key-value pairs that consist
   * of a required key string with a maximum of 128 characters, and an optional value string with a
   * maximum of 256 characters.
   */
  tags: Tag[];
  /**
   * The ID of the cluster that scopes the tag operation. Required when the resource being tagged is
   * a session-scoped resource.
   */
  clusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsInputSchema: Schema<AddTagsInput> = s.object<AddTagsInput>(
  {
    resourceId: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    clusterId: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      tags: "Tags",
      clusterId: "ClusterId",
    },
  },
  { additionalProperties: s.json() },
);
