import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSourceSchema, type ApplicationSource } from "./application-source.js";
import { scalingInstructionSchema, type ScalingInstruction } from "./scaling-instruction.js";

export type UpdateScalingPlanRequest = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /**
   * The version number of the scaling plan. The only valid value is 1. Currently, you cannot have
   * multiple scaling plan versions.
   */
  scalingPlanVersion: number;
  applicationSource?: ApplicationSource;
  /**
   * The scaling instructions. For more information, see ScalingInstruction in the AWS Auto Scaling
   * API Reference.
   */
  scalingInstructions?: ScalingInstruction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScalingPlanRequestSchema: Schema<UpdateScalingPlanRequest> =
  s.object<UpdateScalingPlanRequest>(
    {
      scalingPlanName: s.string(),
      scalingPlanVersion: s.int(),
      applicationSource: s.optional(s.lazy(() => applicationSourceSchema)),
      scalingInstructions: s.optional(s.array(s.lazy(() => scalingInstructionSchema))),
      _keysMap: {
        scalingPlanName: "ScalingPlanName",
        scalingPlanVersion: "ScalingPlanVersion",
        applicationSource: "ApplicationSource",
        scalingInstructions: "ScalingInstructions",
      },
    },
    { additionalProperties: s.json() },
  );
