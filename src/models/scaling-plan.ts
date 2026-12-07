import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationSourceSchema, type ApplicationSource } from "./application-source.js";
import { scalingInstructionSchema, type ScalingInstruction } from "./scaling-instruction.js";
import {
  statusCodeAutoScalingScalingPlanApiSchema,
  type StatusCodeAutoScalingScalingPlanApi,
} from "./status-code-auto-scaling-scaling-plan-api.js";

export type ScalingPlan = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /** The version number of the scaling plan. */
  scalingPlanVersion: number;
  applicationSource: ApplicationSource;
  /** The scaling instructions. */
  scalingInstructions: ScalingInstruction[];
  /**
   * The status of the scaling plan. Active - The scaling plan is active. ActiveWithProblems - The
   * scaling plan is active, but the scaling configuration for one or more resources could not be
   * applied. CreationInProgress - The scaling plan is being created. CreationFailed - The scaling
   * plan could not be created. DeletionInProgress - The scaling plan is being deleted.
   * DeletionFailed - The scaling plan could not be deleted. UpdateInProgress - The scaling plan is
   * being updated. UpdateFailed - The scaling plan could not be updated.
   */
  statusCode: StatusCodeAutoScalingScalingPlanApi;
  /** A simple message about the current status of the scaling plan. */
  statusMessage?: string;
  /** The Unix time stamp when the scaling plan entered the current status. */
  statusStartTime?: Date;
  /** The Unix time stamp when the scaling plan was created. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingPlanSchema: Schema<ScalingPlan> = s.object<ScalingPlan>(
  {
    scalingPlanName: s.string(),
    scalingPlanVersion: s.int(),
    applicationSource: applicationSourceSchema,
    scalingInstructions: s.array(s.lazy(() => scalingInstructionSchema)),
    statusCode: statusCodeAutoScalingScalingPlanApiSchema,
    statusMessage: s.optional(s.string()),
    statusStartTime: s.optional(s.dateTime()),
    creationTime: s.optional(s.dateTime()),
    _keysMap: {
      scalingPlanName: "ScalingPlanName",
      scalingPlanVersion: "ScalingPlanVersion",
      applicationSource: "ApplicationSource",
      scalingInstructions: "ScalingInstructions",
      statusCode: "StatusCode",
      statusMessage: "StatusMessage",
      statusStartTime: "StatusStartTime",
      creationTime: "CreationTime",
    },
  },
  { additionalProperties: s.json() },
);
