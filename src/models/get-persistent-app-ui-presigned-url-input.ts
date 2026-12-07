import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { persistentAppUiTypeSchema, type PersistentAppUiType } from "./persistent-app-ui-type.js";

export type GetPersistentAppUiPresignedUrlInput = {
  /** The persistent application user interface ID associated with the presigned URL. */
  persistentAppUiId: string;
  /** The persistent application user interface type associated with the presigned URL. */
  persistentAppUiType?: PersistentAppUiType;
  /** The application ID associated with the presigned URL. */
  applicationId?: string;
  /** A boolean that represents if the caller is an authentication proxy call. */
  authProxyCall?: boolean;
  /** The execution role ARN associated with the presigned URL. */
  executionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPersistentAppUiPresignedUrlInputSchema: Schema<GetPersistentAppUiPresignedUrlInput> =
  s.object<GetPersistentAppUiPresignedUrlInput>(
    {
      persistentAppUiId: s.string(),
      persistentAppUiType: s.optional(s.lazy(() => persistentAppUiTypeSchema)),
      applicationId: s.optional(s.string()),
      authProxyCall: s.optional(s.boolean()),
      executionRoleArn: s.optional(s.string()),
      _keysMap: {
        persistentAppUiId: "PersistentAppUIId",
        persistentAppUiType: "PersistentAppUIType",
        applicationId: "ApplicationId",
        authProxyCall: "AuthProxyCall",
        executionRoleArn: "ExecutionRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
