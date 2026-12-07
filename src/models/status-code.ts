import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the activity. */
export const StatusCode = {
  PendingSpotBidPlacement: "PendingSpotBidPlacement",
  WaitingForSpotInstanceRequestId: "WaitingForSpotInstanceRequestId",
  WaitingForSpotInstanceId: "WaitingForSpotInstanceId",
  WaitingForInstanceId: "WaitingForInstanceId",
  PreInService: "PreInService",
  InProgress: "InProgress",
  WaitingForElbConnectionDraining: "WaitingForELBConnectionDraining",
  MidLifecycleAction: "MidLifecycleAction",
  WaitingForInstanceWarmup: "WaitingForInstanceWarmup",
  Successful: "Successful",
  Failed: "Failed",
  Cancelled: "Cancelled",
  WaitingForConnectionDraining: "WaitingForConnectionDraining",
  WaitingForInPlaceUpdateToStart: "WaitingForInPlaceUpdateToStart",
  WaitingForInPlaceUpdateToFinalize: "WaitingForInPlaceUpdateToFinalize",
  InPlaceUpdateInProgress: "InPlaceUpdateInProgress",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
