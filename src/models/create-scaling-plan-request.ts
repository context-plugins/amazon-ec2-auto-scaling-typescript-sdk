import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSourceSchema, type ApplicationSource } from "./application-source.js";
import { scalingInstructionSchema, type ScalingInstruction } from "./scaling-instruction.js";

export type CreateScalingPlanRequest = {
  /**
   * The name of the scaling plan. Names cannot contain vertical bars, colons, or forward slashes.
   */
  scalingPlanName: string;
  applicationSource: ApplicationSource;
  /**
   * The scaling instructions. For more information, see ScalingInstruction in the AWS Auto Scaling
   * API Reference.
   */
  scalingInstructions: ScalingInstruction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScalingPlanRequestSchema: Schema<CreateScalingPlanRequest> =
  s.object<CreateScalingPlanRequest>(
    {
      scalingPlanName: s.string(),
      applicationSource: applicationSourceSchema,
      scalingInstructions: s.array(s.lazy(() => scalingInstructionSchema)),
      _keysMap: {
        scalingPlanName: "ScalingPlanName",
        applicationSource: "ApplicationSource",
        scalingInstructions: "ScalingInstructions",
      },
    },
    { additionalProperties: s.json() },
  );
