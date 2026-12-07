import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchTemplateSpecification = {
  /**
   * The ID of the launch template. To get the template ID, use the Amazon EC2
   * DescribeLaunchTemplates API operation. New launch templates can be created using the Amazon EC2
   * CreateLaunchTemplate API. Conditional: You must specify either a LaunchTemplateId or a
   * LaunchTemplateName.
   */
  launchTemplateId?: string;
  /**
   * The name of the launch template. To get the template name, use the Amazon EC2
   * DescribeLaunchTemplates API operation. New launch templates can be created using the Amazon EC2
   * CreateLaunchTemplate API. Conditional: You must specify either a LaunchTemplateId or a
   * LaunchTemplateName.
   */
  launchTemplateName?: string;
  /**
   * The version number, $Latest, or $Default. To get the version number, use the Amazon EC2
   * DescribeLaunchTemplateVersions API operation. New launch template versions can be created using
   * the Amazon EC2 CreateLaunchTemplateVersion API. If the value is $Latest, Amazon EC2 Auto
   * Scaling selects the latest version of the launch template when launching instances. If the
   * value is $Default, Amazon EC2 Auto Scaling selects the default version of the launch template
   * when launching instances. The default value is $Default.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSpecificationSchema: Schema<LaunchTemplateSpecification> =
  s.object<LaunchTemplateSpecification>(
    {
      launchTemplateId: s.optional(s.string()),
      launchTemplateName: s.optional(s.string()),
      version: s.optional(s.string()),
      _keysMap: {
        launchTemplateId: "LaunchTemplateId",
        launchTemplateName: "LaunchTemplateName",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
