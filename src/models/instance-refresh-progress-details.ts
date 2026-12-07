import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceRefreshLivePoolProgressSchema,
  type InstanceRefreshLivePoolProgress,
} from "./instance-refresh-live-pool-progress.js";
import {
  instanceRefreshWarmPoolProgressSchema,
  type InstanceRefreshWarmPoolProgress,
} from "./instance-refresh-warm-pool-progress.js";

export type InstanceRefreshProgressDetails = {
  livePoolProgress?: InstanceRefreshLivePoolProgress;
  warmPoolProgress?: InstanceRefreshWarmPoolProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceRefreshProgressDetailsSchema: Schema<InstanceRefreshProgressDetails> =
  s.object<InstanceRefreshProgressDetails>(
    {
      livePoolProgress: s.optional(s.lazy(() => instanceRefreshLivePoolProgressSchema)),
      warmPoolProgress: s.optional(s.lazy(() => instanceRefreshWarmPoolProgressSchema)),
      _keysMap: {
        livePoolProgress: "LivePoolProgress",
        warmPoolProgress: "WarmPoolProgress",
      },
    },
    { additionalProperties: s.json() },
  );
