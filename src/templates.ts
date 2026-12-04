import type { CMSConfig } from "./config.js";

export function readmeTemplate(config: CMSConfig): string {
  const project = config.project;

  const badges = config.decoration.badges
    ? `
![Version](https://img.shields.io/badge/version-${encodeURIComponent(project.version)}-blue)
![License](https://img.shields.io/badge/license-${encodeURIComponent(String(config.decoration.license || "None"))}-green)
![GitHub](https://img.shields.io/badge/GitHub-${encodeURIComponent(project.repository)}-181717?logo=github)
`
    : "";

  return `# ${project.name}

${badges}

> ${project.description}

## About

${project.name} is an open-source project.

## Installation

\`\`\`bash
git clone https://github.com/${project.repository}.git
cd ${project.repository.split("/").pop()}
\`\`\`

## Features

- Easy to use
- Open source
- Community driven

## Contributing

Contributions are welcome!

Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes.

## License

This project is licensed under the ${config.decoration.license || "custom"} license.
`;
}

export function contributingTemplate(config: CMSConfig): string {
  return `# Contributing to ${config.project.name}

Thank you for considering contributing!

## How to contribute

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request.

Please keep contributions clean, readable and documented.
`;
}

export function codeOfConductTemplate(): string {
  return `# Code of Conduct

## Our standards

We expect everyone in this community to:

- Be respectful.
- Be welcoming.
- Accept constructive criticism.
- Avoid harassment and discrimination.

Unacceptable behavior may result in removal from the community.
`;
}

export function securityTemplate(config: CMSConfig): string {
  return `# Security Policy

## Reporting vulnerabilities

If you discover a security vulnerability in ${config.project.name}, please report it privately to the repository maintainers.

Do not publish sensitive vulnerability details in public issues.

Please include:

- A description of the vulnerability.
- Steps to reproduce it.
- Potential impact.
`;
}

export function issueBugTemplate(): string {
  return `name: Bug Report
description: Report a problem
title: "[BUG] "
labels:
  - bug
body:
  - type: textarea
    attributes:
      label: Description
      description: Explain the problem.
    validations:
      required: true

  - type: textarea
    attributes:
      label: Steps to reproduce
    validations:
      required: true

  - type: textarea
    attributes:
      label: Expected behavior
    validations:
      required: true
`;
}

export function issueFeatureTemplate(): string {
  return `name: Feature Request
description: Suggest an improvement
title: "[FEATURE] "
labels:
  - enhancement
body:
  - type: textarea
    attributes:
      label: Feature description
    validations:
      required: true

  - type: textarea
    attributes:
      label: Why is this useful?
    validations:
      required: true
`;
}

export function pullRequestTemplate(): string {
  return `# Pull Request

## Changes

Describe your changes.

## Testing

Explain how you tested them.

## Checklist

- [ ] My code follows the project's conventions.
- [ ] I tested my changes.
- [ ] I updated documentation if necessary.
`;
}

export function workflowTemplate(): string {
  return `name: Build

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Repository information
        run: echo "Repository build started."
`;
}

export function fundingTemplate(): string {
  return `# Add your funding platforms here.
# github: username
# patreon: username
# ko_fi: username
`;
}

export function mitLicenseTemplate(name: string): string {
  return `MIT License

Copyright (c) ${new Date().getFullYear()} ${name}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files, to deal in the Software
without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
`;
}
