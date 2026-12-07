import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceRefreshProgressDetailsSchema,
  type InstanceRefreshProgressDetails,
} from "./instance-refresh-progress-details.js";

export type RollbackDetails = {
  /**
   * The reason for this instance refresh rollback (for example, whether a manual or automatic
   * rollback was initiated).
   */
  rollbackReason?: string;
  /** The date and time at which the rollback began. */
  rollbackStartTime?: Date;
  /** Indicates the value of PercentageComplete at the time the rollback started. */
  percentageCompleteOnRollback?: number;
  /** Indicates the value of InstancesToUpdate at the time the rollback started. */
  instancesToUpdateOnRollback?: number;
  progressDetailsOnRollback?: InstanceRefreshProgressDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackDetailsSchema: Schema<RollbackDetails> = s.object<RollbackDetails>(
  {
    rollbackReason: s.optional(s.string()),
    rollbackStartTime: s.optional(s.dateTime()),
    percentageCompleteOnRollback: s.optional(s.int()),
    instancesToUpdateOnRollback: s.optional(s.int()),
    progressDetailsOnRollback: s.optional(s.lazy(() => instanceRefreshProgressDetailsSchema)),
    _keysMap: {
      rollbackReason: "RollbackReason",
      rollbackStartTime: "RollbackStartTime",
      percentageCompleteOnRollback: "PercentageCompleteOnRollback",
      instancesToUpdateOnRollback: "InstancesToUpdateOnRollback",
      progressDetailsOnRollback: "ProgressDetailsOnRollback",
    },
  },
  { additionalProperties: s.json() },
);
