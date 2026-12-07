import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonEmrAutoTerminationPolicyApi: (subPath: string) => UrlTemplate;
  defaultAmazonEmrEndpointsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://emr-serverless.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonEmrAutoTerminationPolicyApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://elasticmapreduce.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonEmrEndpointsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://emr-containers.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonEmrAutoTerminationPolicyApi: resolveBaseUrl(
      defaultAmazonEmrAutoTerminationPolicyApiServer(options),
    ),
    defaultAmazonEmrEndpointsApi: resolveBaseUrl(defaultAmazonEmrEndpointsApiServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonEmrAutoTerminationPolicyApi: (subPath) => ({
      baseUrl: base.defaultAmazonEmrAutoTerminationPolicyApi,
      subPath,
    }),
    defaultAmazonEmrEndpointsApi: (subPath) => ({ baseUrl: base.defaultAmazonEmrEndpointsApi, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonEmrAutoTerminationPolicyApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonEmrAutoTerminationPolicyApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonEmrAutoTerminationPolicyApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonEmrAutoTerminationPolicyApi.region.decode(
        options.serverOptions?.defaultAmazonEmrAutoTerminationPolicyApi?.region,
      ),
    },
  };
}

function defaultAmazonEmrEndpointsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonEmrEndpointsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonEmrEndpointsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonEmrEndpointsApi.region.decode(
        options.serverOptions?.defaultAmazonEmrEndpointsApi?.region,
      ),
    },
  };
}
