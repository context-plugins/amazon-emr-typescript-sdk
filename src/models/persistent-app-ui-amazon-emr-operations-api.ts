import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  persistentAppUiTypeListSchema,
  type PersistentAppUiTypeList,
} from "./persistent-app-ui-type-list.js";
import { tagSchema, type Tag } from "./tag.js";

export type PersistentAppUiAmazonEmrOperationsApi = {
  /** The identifier for the persistent application user interface object. */
  persistentAppUiId?: string;
  /**
   * The type list for the persistent application user interface object. Valid values include SHS,
   * YTS, or TEZ.
   */
  persistentAppUiTypeList?: PersistentAppUiTypeList[];
  /** The status for the persistent application user interface object. */
  persistentAppUiStatus?: string;
  /** The author ID for the persistent application user interface object. */
  authorId?: string;
  /** The creation date and time for the persistent application user interface object. */
  creationTime?: Date;
  /** The date and time the persistent application user interface object was last changed. */
  lastModifiedTime?: Date;
  /** The reason the persistent application user interface object was last changed. */
  lastStateChangeReason?: string;
  /** A collection of tags for the persistent application user interface object. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const persistentAppUiAmazonEmrOperationsApiSchema: Schema<PersistentAppUiAmazonEmrOperationsApi> =
  s.object<PersistentAppUiAmazonEmrOperationsApi>(
    {
      persistentAppUiId: s.optional(s.string()),
      persistentAppUiTypeList: s.optional(s.array(s.lazy(() => persistentAppUiTypeListSchema))),
      persistentAppUiStatus: s.optional(s.string()),
      authorId: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastStateChangeReason: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        persistentAppUiId: "PersistentAppUIId",
        persistentAppUiTypeList: "PersistentAppUITypeList",
        persistentAppUiStatus: "PersistentAppUIStatus",
        authorId: "AuthorId",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        lastStateChangeReason: "LastStateChangeReason",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
