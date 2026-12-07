import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status for the instance refresh operation: Pending - The request was created, but the
 * instance refresh has not started. InProgress - An instance refresh is in progress. Successful -
 * An instance refresh completed successfully. Failed - An instance refresh failed to complete. You
 * can troubleshoot using the status reason and the scaling activities. Cancelling - An ongoing
 * instance refresh is being cancelled. Cancelled - The instance refresh is cancelled.
 * RollbackInProgress - An instance refresh is being rolled back. RollbackFailed - The rollback
 * failed to complete. You can troubleshoo
 */
export const StatusAutoScalingOperationsApi = {
  Pending: "Pending",
  InProgress: "InProgress",
  Successful: "Successful",
  Failed: "Failed",
  Cancelling: "Cancelling",
  Cancelled: "Cancelled",
  RollbackInProgress: "RollbackInProgress",
  RollbackFailed: "RollbackFailed",
  RollbackSuccessful: "RollbackSuccessful",
  Baking: "Baking",
} as const;
export type StatusAutoScalingOperationsApi =
  | (typeof StatusAutoScalingOperationsApi)[keyof typeof StatusAutoScalingOperationsApi]
  | (string & {});

export const statusAutoScalingOperationsApiSchema: EnumSchema<StatusAutoScalingOperationsApi> =
  s.enumOf<StatusAutoScalingOperationsApi>(StatusAutoScalingOperationsApi);
