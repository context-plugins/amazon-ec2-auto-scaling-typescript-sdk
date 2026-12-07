import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredConfigurationSchema, type DesiredConfiguration } from "./desired-configuration.js";
import {
  instanceRefreshProgressDetailsSchema,
  type InstanceRefreshProgressDetails,
} from "./instance-refresh-progress-details.js";
import { refreshPreferencesSchema, type RefreshPreferences } from "./refresh-preferences.js";
import { rollbackDetailsSchema, type RollbackDetails } from "./rollback-details.js";
import {
  statusAutoScalingOperationsApiSchema,
  type StatusAutoScalingOperationsApi,
} from "./status-auto-scaling-operations-api.js";
import { strategySchema, type Strategy } from "./strategy.js";

export type InstanceRefresh = {
  /** The instance refresh ID. */
  instanceRefreshId?: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /**
   * The current status for the instance refresh operation: Pending - The request was created, but
   * the instance refresh has not started. InProgress - An instance refresh is in progress.
   * Successful - An instance refresh completed successfully. Failed - An instance refresh failed to
   * complete. You can troubleshoot using the status reason and the scaling activities. Cancelling -
   * An ongoing instance refresh is being cancelled. Cancelled - The instance refresh is cancelled.
   * RollbackInProgress - An instance refresh is being rolled back. RollbackFailed - The rollback
   * failed to complete. You can troubleshoo
   */
  status?: StatusAutoScalingOperationsApi;
  /** The explanation for the specific status assigned to this operation. */
  statusReason?: string;
  /** The date and time at which the instance refresh began. */
  startTime?: Date;
  /** The date and time at which the instance refresh ended. */
  endTime?: Date;
  /**
   * The percentage of the instance refresh that is complete. For each instance replacement, Amazon
   * EC2 Auto Scaling tracks the instance's health status and warm-up time. When the instance's
   * health status changes to healthy and the specified warm-up time passes, the instance is
   * considered updated and is added to the percentage complete. PercentageComplete does not include
   * instances that are replaced during a rollback. This value gradually goes back down to zero
   * during a rollback.
   */
  percentageComplete?: number;
  /**
   * The number of instances remaining to update before the instance refresh is complete. If you
   * roll back the instance refresh, InstancesToUpdate shows you the number of instances that were
   * not yet updated by the instance refresh. Therefore, these instances don't need to be replaced
   * as part of the rollback.
   */
  instancesToUpdate?: number;
  progressDetails?: InstanceRefreshProgressDetails;
  preferences?: RefreshPreferences;
  desiredConfiguration?: DesiredConfiguration;
  rollbackDetails?: RollbackDetails;
  /**
   * The strategy to use for the instance refresh. This determines how instances in the Auto Scaling
   * group are updated. Default is Rolling. Rolling – Terminates instances and launches replacements
   * in batches ReplaceRootVolume – Updates instances by replacing only the root volume without
   * terminating the instance
   */
  strategy?: Strategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRefreshSchema: Schema<InstanceRefresh> = s.object<InstanceRefresh>(
  {
    instanceRefreshId: s.optional(s.string()),
    autoScalingGroupName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAutoScalingOperationsApiSchema)),
    statusReason: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    percentageComplete: s.optional(s.int()),
    instancesToUpdate: s.optional(s.int()),
    progressDetails: s.optional(s.lazy(() => instanceRefreshProgressDetailsSchema)),
    preferences: s.optional(s.lazy(() => refreshPreferencesSchema)),
    desiredConfiguration: s.optional(s.lazy(() => desiredConfigurationSchema)),
    rollbackDetails: s.optional(s.lazy(() => rollbackDetailsSchema)),
    strategy: s.optional(s.lazy(() => strategySchema)),
    _keysMap: {
      instanceRefreshId: "InstanceRefreshId",
      autoScalingGroupName: "AutoScalingGroupName",
      status: "Status",
      statusReason: "StatusReason",
      startTime: "StartTime",
      endTime: "EndTime",
      percentageComplete: "PercentageComplete",
      instancesToUpdate: "InstancesToUpdate",
      progressDetails: "ProgressDetails",
      preferences: "Preferences",
      desiredConfiguration: "DesiredConfiguration",
      rollbackDetails: "RollbackDetails",
      strategy: "Strategy",
    },
  },
  { additionalProperties: s.json() },
);
