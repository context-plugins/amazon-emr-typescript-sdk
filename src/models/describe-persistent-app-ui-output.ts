import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  persistentAppUiAmazonEmrOperationsApiSchema,
  type PersistentAppUiAmazonEmrOperationsApi,
} from "./persistent-app-ui-amazon-emr-operations-api.js";

export type DescribePersistentAppUiOutput = {
  persistentAppUi?: PersistentAppUiAmazonEmrOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePersistentAppUiOutputSchema: Schema<DescribePersistentAppUiOutput> =
  s.object<DescribePersistentAppUiOutput>(
    {
      persistentAppUi: s.optional(s.lazy(() => persistentAppUiAmazonEmrOperationsApiSchema)),
      _keysMap: {
        persistentAppUi: "PersistentAppUI",
      },
    },
    { additionalProperties: s.json() },
  );
