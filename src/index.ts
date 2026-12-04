#!/usr/bin/env node

import { Command } from "commander";
import fs from "node:fs";

import { logger } from "./logger.js";
import { loadConfig } from "./config.js";
import { decorate } from "./decorator.js";

const program = new Command();

program
  .name("cms")
  .description("CMS.REPO - GitHub Repository Decorator")
  .version("1.0.0");

program
  .command("init")
  .description("Create a CMS configuration")
  .action(() => {
    if (fs.existsSync("cms.yml")) {
      logger.warning("cms.yml already exists.");
      return;
    }

    const example = new URL("../cms.example.yml", import.meta.url);
    const content = fs.readFileSync(example, "utf8");

    fs.writeFileSync("cms.yml", content);

    logger.success("Created cms.yml");
    logger.info("Edit cms.yml before decorating.");
  });

program
  .command("decorate")
  .description("Decorate your repository")
  .option("-f, --force", "Overwrite existing files")
  .action(options => {
    try {
      logger.title();

      const config = loadConfig();

      decorate(config, {
        force: options.force
      });

      logger.success("Repository decoration completed!");
    } catch (error) {
      logger.error(
        error instanceof Error ? error.message : String(error)
      );

      process.exitCode = 1;
    }
  });

program
  .command("preview")
  .description("Preview decoration without changing files")
  .action(() => {
    try {
      logger.title();

      const config = loadConfig();

      decorate(config, {
        preview: true
      });

      logger.success("Preview completed. No files changed.");
    } catch (error) {
      logger.error(
        error instanceof Error ? error.message : String(error)
      );

      process.exitCode = 1;
    }
  });

program.parse();
