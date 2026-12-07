import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AutoScalingGroupApi } from "./resources/auto-scaling-group-api.js";
import { LaunchConfigurationApi } from "./resources/launch-configuration-api.js";
import { LifecycleHookApi } from "./resources/lifecycle-hook-api.js";
import { LoadBalancerTargetGroup } from "./resources/load-balancer-target-group.js";
import { LoadBalancer } from "./resources/load-balancer.js";
import { NotificationConfigurationApi } from "./resources/notification-configuration-api.js";
import { Operations } from "./resources/operations.js";
import { Policy } from "./resources/policy.js";
import { ScalingPlanApi } from "./resources/scaling-plan-api.js";
import { ScheduledAction } from "./resources/scheduled-action.js";
import { TrafficSource } from "./resources/traffic-source.js";
import { WarmPool } from "./resources/warm-pool.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Auto Scaling. 4 operation(s).
 */
export class AmazonEc2AutoScalingClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #autoScalingGroupApi?: AutoScalingGroupApi;
  #launchConfigurationApi?: LaunchConfigurationApi;
  #lifecycleHookApi?: LifecycleHookApi;
  #loadBalancer?: LoadBalancer;
  #loadBalancerTargetGroup?: LoadBalancerTargetGroup;
  #notificationConfigurationApi?: NotificationConfigurationApi;
  #operations?: Operations;
  #policy?: Policy;
  #scalingPlanApi?: ScalingPlanApi;
  #scheduledAction?: ScheduledAction;
  #trafficSource?: TrafficSource;
  #warmPool?: WarmPool;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_EC2_AUTO_SCALING_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEc2AutoScalingClient/0.1.0 TypeScript", schema: s.string() },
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

  get autoScalingGroupApi(): AutoScalingGroupApi {
    return (this.#autoScalingGroupApi ??= new AutoScalingGroupApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get launchConfigurationApi(): LaunchConfigurationApi {
    return (this.#launchConfigurationApi ??= new LaunchConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get lifecycleHookApi(): LifecycleHookApi {
    return (this.#lifecycleHookApi ??= new LifecycleHookApi(this.#rawClient, this.#servers, this.#auth));
  }

  get loadBalancer(): LoadBalancer {
    return (this.#loadBalancer ??= new LoadBalancer(this.#rawClient, this.#servers, this.#auth));
  }

  get loadBalancerTargetGroup(): LoadBalancerTargetGroup {
    return (this.#loadBalancerTargetGroup ??= new LoadBalancerTargetGroup(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get notificationConfigurationApi(): NotificationConfigurationApi {
    return (this.#notificationConfigurationApi ??= new NotificationConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get policy(): Policy {
    return (this.#policy ??= new Policy(this.#rawClient, this.#servers, this.#auth));
  }

  get scalingPlanApi(): ScalingPlanApi {
    return (this.#scalingPlanApi ??= new ScalingPlanApi(this.#rawClient, this.#servers, this.#auth));
  }

  get scheduledAction(): ScheduledAction {
    return (this.#scheduledAction ??= new ScheduledAction(this.#rawClient, this.#servers, this.#auth));
  }

  get trafficSource(): TrafficSource {
    return (this.#trafficSource ??= new TrafficSource(this.#rawClient, this.#servers, this.#auth));
  }

  get warmPool(): WarmPool {
    return (this.#warmPool ??= new WarmPool(this.#rawClient, this.#servers, this.#auth));
  }
}
