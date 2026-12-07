import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forecastDataTypeSchema, type ForecastDataType } from "./forecast-data-type.js";
import {
  scalableDimensionGetScalingPlanResourceForecastDataRequestSchema,
  type ScalableDimensionGetScalingPlanResourceForecastDataRequest,
} from "./scalable-dimension-get-scaling-plan-resource-forecast-data-request.js";
import {
  serviceNamespaceGetScalingPlanResourceForecastDataRequestSchema,
  type ServiceNamespaceGetScalingPlanResourceForecastDataRequest,
} from "./service-namespace-get-scaling-plan-resource-forecast-data-request.js";

export type GetScalingPlanResourceForecastDataRequest = {
  /** The name of the scaling plan. */
  scalingPlanName: string;
  /** The version number of the scaling plan. Currently, the only valid value is 1. */
  scalingPlanVersion: number;
  /** The namespace of the AWS service. The only valid value is autoscaling. */
  serviceNamespace: ServiceNamespaceGetScalingPlanResourceForecastDataRequest;
  /**
   * The ID of the resource. This string consists of a prefix (autoScalingGroup) followed by the
   * name of a specified Auto Scaling group (my-asg). Example: autoScalingGroup/my-asg.
   */
  resourceId: string;
  /**
   * The scalable dimension for the resource. The only valid value is
   * autoscaling:autoScalingGroup:DesiredCapacity.
   */
  scalableDimension: ScalableDimensionGetScalingPlanResourceForecastDataRequest;
  /**
   * The type of forecast data to get. LoadForecast: The load metric forecast. CapacityForecast: The
   * capacity forecast. ScheduledActionMinCapacity: The minimum capacity for each scheduled scaling
   * action. This data is calculated as the larger of two values: the capacity forecast or the
   * minimum capacity in the scaling instruction. ScheduledActionMaxCapacity: The maximum capacity
   * for each scheduled scaling action. The calculation used is determined by the predictive scaling
   * maximum capacity behavior setting in the scaling instruction.
   */
  forecastDataType: ForecastDataType;
  /**
   * The inclusive start time of the time range for the forecast data to get. The date and time can
   * be at most 56 days before the current date and time.
   */
  startTime: Date;
  /**
   * The exclusive end time of the time range for the forecast data to get. The maximum time
   * duration between the start and end time is seven days. Although this parameter can accept a
   * date and time that is more than two days in the future, the availability of forecast data has
   * limits. AWS Auto Scaling only issues forecasts for periods of two days in advance.
   */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScalingPlanResourceForecastDataRequestSchema: Schema<GetScalingPlanResourceForecastDataRequest> =
  s.object<GetScalingPlanResourceForecastDataRequest>(
    {
      scalingPlanName: s.string(),
      scalingPlanVersion: s.int(),
      serviceNamespace: serviceNamespaceGetScalingPlanResourceForecastDataRequestSchema,
      resourceId: s.string(),
      scalableDimension: scalableDimensionGetScalingPlanResourceForecastDataRequestSchema,
      forecastDataType: forecastDataTypeSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      _keysMap: {
        scalingPlanName: "ScalingPlanName",
        scalingPlanVersion: "ScalingPlanVersion",
        serviceNamespace: "ServiceNamespace",
        resourceId: "ResourceId",
        scalableDimension: "ScalableDimension",
        forecastDataType: "ForecastDataType",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
