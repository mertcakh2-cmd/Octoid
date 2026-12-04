import fs from "node:fs";
import YAML from "yaml";

export interface CMSConfig {
  project: {
    name: string;
    description: string;
    version: string;
    repository: string;
  };

  decoration: {
    readme: boolean;
    badges: boolean;
    license: string | false;
    contributing: boolean;
    code_of_conduct: boolean;
    security: boolean;
  };

  github: {
    issue_templates: boolean;
    pull_request_template: boolean;
    workflows: boolean;
    funding: boolean;
  };

  style: {
    readme: string;
    badges: string;
    heading_style: string;
  };
}

export function loadConfig(): CMSConfig {
  if (!fs.existsSync("cms.yml")) {
    throw new Error(
      "cms.yml not found. Run 'cms init' first."
    );
  }

  const raw = fs.readFileSync("cms.yml", "utf8");
  const config = YAML.parse(raw) as CMSConfig;

  if (!config.project?.name) {
    throw new Error("Project name is required.");
  }

  if (!config.project.repository?.includes("/")) {
    throw new Error(
      "Repository must use the format username/repository."
    );
  }

  return config;
}
