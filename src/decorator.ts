import type { CMSConfig } from "./config.js";
import { writeFile } from "./filesystem.js";

import {
  readmeTemplate,
  contributingTemplate,
  codeOfConductTemplate,
  securityTemplate,
  issueBugTemplate,
  issueFeatureTemplate,
  pullRequestTemplate,
  workflowTemplate,
  fundingTemplate,
  mitLicenseTemplate
} from "./templates.js";

export function decorate(
  config: CMSConfig,
  options: {
    force?: boolean;
    preview?: boolean;
  } = {}
) {
  const force = options.force ?? false;
  const preview = options.preview ?? false;

  const add = (path: string, content: string) => {
    writeFile(path, content, force, preview);
  };

  if (config.decoration.readme) {
    add("README.md", readmeTemplate(config));
  }

  if (config.decoration.contributing) {
    add("CONTRIBUTING.md", contributingTemplate(config));
  }

  if (config.decoration.code_of_conduct) {
    add("CODE_OF_CONDUCT.md", codeOfConductTemplate());
  }

  if (config.decoration.security) {
    add("SECURITY.md", securityTemplate(config));
  }

  if (config.decoration.license === "MIT") {
    add("LICENSE", mitLicenseTemplate(config.project.name));
  }

  if (config.github.issue_templates) {
    add(".github/ISSUE_TEMPLATE/bug.yml", issueBugTemplate());
    add(".github/ISSUE_TEMPLATE/feature.yml", issueFeatureTemplate());
  }

  if (config.github.pull_request_template) {
    add(
      ".github/PULL_REQUEST_TEMPLATE.md",
      pullRequestTemplate()
    );
  }

  if (config.github.workflows) {
    add(
      ".github/workflows/build.yml",
      workflowTemplate()
    );
  }

  if (config.github.funding) {
    add(".github/FUNDING.yml", fundingTemplate());
  }
}
