import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsInput = {
  /**
   * The Amazon EMR resource identifier from which tags will be removed. For example, a cluster
   * identifier or an Amazon EMR Studio ID.
   */
  resourceId: string;
  /** A list of tag keys to remove from the resource. */
  tagKeys: string[];
  /**
   * The ID of the cluster that scopes the tag operation. Required when the resource being untagged
   * is a session-scoped resource.
   */
  clusterId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsInputSchema: Schema<RemoveTagsInput> = s.object<RemoveTagsInput>(
  {
    resourceId: s.string(),
    tagKeys: s.array(s.string()),
    clusterId: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      tagKeys: "TagKeys",
      clusterId: "ClusterId",
    },
  },
  { additionalProperties: s.json() },
);
