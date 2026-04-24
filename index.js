#!/usr/bin/env node

const { Command } = require("commander");
const packageJson = require("./package.json");
const Logger = require("./logger");
const { KnowB4Decode } = require("./knowb4_decode");

const program = new Command();

program
  .name(packageJson.name)
  .description(packageJson.description)
  .version(
    packageJson.version,
    "-v, --version",
    "Show application version and exit.",
  )
  .option("-u, --url <url>", "knowb4 egress URL to parse");

program.parse(process.argv);

const options = program.opts();

if (!options.url) {
  console.error("Error: URL is required.");
  program.help({ error: true });
}

function printDecoded(knowb4) {
  Logger.TerminalPrintBlue(
    "================================================================================",
  );
  if (knowb4.domain !== "links.eu1.defend.egress.com") {
    Logger.LogWarning("Encoded URL is not a links.eu1.defend.egress.com URL");
  }
  Logger.TerminalPrintGreen(`| Decoded URL: ${knowb4.urlDecoded}`);
  Logger.TerminalPrintBlue(
    "================================================================================",
  );
}

function main() {
  const knowb4 = new KnowB4Decode(options);

  if (!knowb4.decode()) {
    Logger.LogError("Failed to decode the URL");
    process.exit(1);
  }

  printDecoded(knowb4);
  KnowB4Decode.AnalyzeURL(knowb4.urlDecoded);
}

main();
