import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main() {
  const content = readFileSync(new URL("./apology.txt", import.meta.url));
  const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(content);

  if (!text.endsWith("\n") || text.endsWith("\n\n")) {
    throw new Error("apology.txt must end with exactly one LF");
  }

  const line = text.slice(0, -1);
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("apology.txt must contain one nonempty line");
  }

  if ([...line].length > 280) {
    throw new Error("apology.txt must contain at most 280 Unicode code points");
  }
  if (/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)) {
    throw new Error("apology.txt must not contain control, format, or line-separator characters");
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDirectory !== undefined) {
    if (outputDirectory.trim().length === 0 || !statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must be a nonblank path to an existing directory");
    }

    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, content);
    chmodSync(outputFile, 0o644);
  }

  writeFileSync(process.stdout.fd, content);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Apology entry: ${message}\n`);
  process.exitCode = 1;
}
