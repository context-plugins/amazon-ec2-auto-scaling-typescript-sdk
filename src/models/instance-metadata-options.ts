import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpEndpointSchema, type HttpEndpoint } from "./http-endpoint.js";
import { httpTokensSchema, type HttpTokens } from "./http-tokens.js";

export type InstanceMetadataOptions = {
  /**
   * The state of token usage for your instance metadata requests. If the parameter is not specified
   * in the request, the default state is optional. If the state is optional, you can choose to
   * retrieve instance metadata with or without a signed token header on your request. If you
   * retrieve the IAM role credentials without a token, the version 1.0 role credentials are
   * returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0
   * role credentials are returned. If the state is required, you must send a signed token header
   * with any instance metadata retrieval requests. I
   */
  httpTokens?: HttpTokens;
  /**
   * The desired HTTP PUT response hop limit for instance metadata requests. The larger the number,
   * the further instance metadata requests can travel. Default: 1
   */
  httpPutResponseHopLimit?: number;
  /**
   * This parameter enables or disables the HTTP metadata endpoint on your instances. If the
   * parameter is not specified, the default state is enabled. If you specify a value of disabled,
   * you will not be able to access your instance metadata.
   */
  httpEndpoint?: HttpEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMetadataOptionsSchema: Schema<InstanceMetadataOptions> =
  s.object<InstanceMetadataOptions>(
    {
      httpTokens: s.optional(s.lazy(() => httpTokensSchema)),
      httpPutResponseHopLimit: s.optional(s.int()),
      httpEndpoint: s.optional(s.lazy(() => httpEndpointSchema)),
      _keysMap: {
        httpTokens: "HttpTokens",
        httpPutResponseHopLimit: "HttpPutResponseHopLimit",
        httpEndpoint: "HttpEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
