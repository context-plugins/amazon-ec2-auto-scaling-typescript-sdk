import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the scaling plan. Active - The scaling plan is active. ActiveWithProblems - The
 * scaling plan is active, but the scaling configuration for one or more resources could not be
 * applied. CreationInProgress - The scaling plan is being created. CreationFailed - The scaling
 * plan could not be created. DeletionInProgress - The scaling plan is being deleted. DeletionFailed
 * - The scaling plan could not be deleted. UpdateInProgress - The scaling plan is being updated.
 * UpdateFailed - The scaling plan could not be updated.
 */
export const StatusCodeAutoScalingScalingPlanApi = {
  Active: "Active",
  ActiveWithProblems: "ActiveWithProblems",
  CreationInProgress: "CreationInProgress",
  CreationFailed: "CreationFailed",
  DeletionInProgress: "DeletionInProgress",
  DeletionFailed: "DeletionFailed",
  UpdateInProgress: "UpdateInProgress",
  UpdateFailed: "UpdateFailed",
} as const;
export type StatusCodeAutoScalingScalingPlanApi =
  | (typeof StatusCodeAutoScalingScalingPlanApi)[keyof typeof StatusCodeAutoScalingScalingPlanApi]
  | (string & {});

export const statusCodeAutoScalingScalingPlanApiSchema: EnumSchema<StatusCodeAutoScalingScalingPlanApi> =
  s.enumOf<StatusCodeAutoScalingScalingPlanApi>(StatusCodeAutoScalingScalingPlanApi);
