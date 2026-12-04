import fs from "node:fs";
import path from "node:path";
import { logger } from "./logger.js";

export function writeFile(
  filePath: string,
  content: string,
  force = false,
  preview = false
) {
  const root = process.cwd();
  const target = path.resolve(root, filePath);

  if (target !== root && !target.startsWith(root + path.sep)) {
    throw new Error(`Unsafe file path: ${filePath}`);
  }

  const exists = fs.existsSync(target);

  if (exists && !force) {
    logger.warning(`Skipped existing file: ${filePath}`);
    return;
  }

  if (preview) {
    logger.info(`Would create/update: ${filePath}`);
    return;
  }

  fs.mkdirSync(path.dirname(target), {
    recursive: true
  });

  fs.writeFileSync(target, content, "utf8");

  logger.success(`${exists ? "Updated" : "Created"}: ${filePath}`);
}
