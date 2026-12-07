import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cpuPerformanceFactorRequestSchema,
  type CpuPerformanceFactorRequest,
} from "./cpu-performance-factor-request.js";

export type BaselinePerformanceFactorsRequest = {
  cpu?: CpuPerformanceFactorRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselinePerformanceFactorsRequestSchema: Schema<BaselinePerformanceFactorsRequest> =
  s.object<BaselinePerformanceFactorsRequest>(
    {
      cpu: s.optional(s.lazy(() => cpuPerformanceFactorRequestSchema)),
      _keysMap: {
        cpu: "Cpu",
      },
    },
    { additionalProperties: s.json() },
  );
