import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A description of the current lifecycle state. The Quarantined state is not used. For more
 * information, see Amazon EC2 Auto Scaling instance lifecycle in the Amazon EC2 Auto Scaling User
 * Guide.
 */
export const LifecycleState = {
  Pending: "Pending",
  PendingWait: "Pending:Wait",
  PendingProceed: "Pending:Proceed",
  Quarantined: "Quarantined",
  InService: "InService",
  Terminating: "Terminating",
  TerminatingWait: "Terminating:Wait",
  TerminatingProceed: "Terminating:Proceed",
  TerminatingRetained: "Terminating:Retained",
  Terminated: "Terminated",
  Detaching: "Detaching",
  Detached: "Detached",
  EnteringStandby: "EnteringStandby",
  Standby: "Standby",
  ReplacingRootVolume: "ReplacingRootVolume",
  ReplacingRootVolumeWait: "ReplacingRootVolume:Wait",
  ReplacingRootVolumeProceed: "ReplacingRootVolume:Proceed",
  RootVolumeReplaced: "RootVolumeReplaced",
  WarmedPending: "Warmed:Pending",
  WarmedPendingWait: "Warmed:Pending:Wait",
  WarmedPendingProceed: "Warmed:Pending:Proceed",
  WarmedPendingRetained: "Warmed:Pending:Retained",
  WarmedTerminating: "Warmed:Terminating",
  WarmedTerminatingWait: "Warmed:Terminating:Wait",
  WarmedTerminatingProceed: "Warmed:Terminating:Proceed",
  WarmedTerminatingRetained: "Warmed:Terminating:Retained",
  WarmedTerminated: "Warmed:Terminated",
  WarmedStopped: "Warmed:Stopped",
  WarmedRunning: "Warmed:Running",
  WarmedHibernated: "Warmed:Hibernated",
} as const;
export type LifecycleState = (typeof LifecycleState)[keyof typeof LifecycleState] | (string & {});

export const lifecycleStateSchema: EnumSchema<LifecycleState> = s.enumOf<LifecycleState>(LifecycleState);
