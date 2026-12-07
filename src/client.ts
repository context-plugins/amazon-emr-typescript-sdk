import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Applications } from "./resources/applications.js";
import { AutoTerminationPolicyApi } from "./resources/auto-termination-policy-api.js";
import { Clusters } from "./resources/clusters.js";
import { Endpoints } from "./resources/endpoints.js";
import { InstanceFleetApi } from "./resources/instance-fleet-api.js";
import { InstanceGroupApi } from "./resources/instance-group-api.js";
import { JobTemplates } from "./resources/job-templates.js";
import { Jobruns } from "./resources/jobruns.js";
import { ManagedScalingPolicyApi } from "./resources/managed-scaling-policy-api.js";
import { NotebookExecutionApi } from "./resources/notebook-execution-api.js";
import { Operations } from "./resources/operations.js";
import { SecurityConfigurationApi } from "./resources/security-configuration-api.js";
import { SessionApi } from "./resources/session-api.js";
import { StepApi } from "./resources/step-api.js";
import { StudioApi } from "./resources/studio-api.js";
import { StudioSessionMapping } from "./resources/studio-session-mapping.js";
import { Tags } from "./resources/tags.js";
import { VirtualClusters } from "./resources/virtual-clusters.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon EMR. 5 operation(s).
 */
export class AmazonEmrClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #applications?: Applications;
  #autoTerminationPolicyApi?: AutoTerminationPolicyApi;
  #clusters?: Clusters;
  #endpoints?: Endpoints;
  #instanceFleetApi?: InstanceFleetApi;
  #instanceGroupApi?: InstanceGroupApi;
  #jobTemplates?: JobTemplates;
  #jobruns?: Jobruns;
  #managedScalingPolicyApi?: ManagedScalingPolicyApi;
  #notebookExecutionApi?: NotebookExecutionApi;
  #operations?: Operations;
  #securityConfigurationApi?: SecurityConfigurationApi;
  #sessionApi?: SessionApi;
  #stepApi?: StepApi;
  #studioApi?: StudioApi;
  #studioSessionMapping?: StudioSessionMapping;
  #tags?: Tags;
  #virtualClusters?: VirtualClusters;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EMR_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEmrClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get autoTerminationPolicyApi(): AutoTerminationPolicyApi {
    return (this.#autoTerminationPolicyApi ??= new AutoTerminationPolicyApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get clusters(): Clusters {
    return (this.#clusters ??= new Clusters(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoints(): Endpoints {
    return (this.#endpoints ??= new Endpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get instanceFleetApi(): InstanceFleetApi {
    return (this.#instanceFleetApi ??= new InstanceFleetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get instanceGroupApi(): InstanceGroupApi {
    return (this.#instanceGroupApi ??= new InstanceGroupApi(this.#rawClient, this.#servers, this.#auth));
  }

  get jobTemplates(): JobTemplates {
    return (this.#jobTemplates ??= new JobTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get jobruns(): Jobruns {
    return (this.#jobruns ??= new Jobruns(this.#rawClient, this.#servers, this.#auth));
  }

  get managedScalingPolicyApi(): ManagedScalingPolicyApi {
    return (this.#managedScalingPolicyApi ??= new ManagedScalingPolicyApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get notebookExecutionApi(): NotebookExecutionApi {
    return (this.#notebookExecutionApi ??= new NotebookExecutionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get securityConfigurationApi(): SecurityConfigurationApi {
    return (this.#securityConfigurationApi ??= new SecurityConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get sessionApi(): SessionApi {
    return (this.#sessionApi ??= new SessionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get stepApi(): StepApi {
    return (this.#stepApi ??= new StepApi(this.#rawClient, this.#servers, this.#auth));
  }

  get studioApi(): StudioApi {
    return (this.#studioApi ??= new StudioApi(this.#rawClient, this.#servers, this.#auth));
  }

  get studioSessionMapping(): StudioSessionMapping {
    return (this.#studioSessionMapping ??= new StudioSessionMapping(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get virtualClusters(): VirtualClusters {
    return (this.#virtualClusters ??= new VirtualClusters(this.#rawClient, this.#servers, this.#auth));
  }
}
