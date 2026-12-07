import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter
 * is not specified, the default state is enabled. If you specify a value of disabled, you will not
 * be able to access your instance metadata.
 */
export const HttpEndpoint = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpoint = (typeof HttpEndpoint)[keyof typeof HttpEndpoint] | (string & {});

export const httpEndpointSchema: EnumSchema<HttpEndpoint> = s.enumOf<HttpEndpoint>(HttpEndpoint);
