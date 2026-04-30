require("dotenv").config();
const { program } = require("commander");

const search = require("./commands/search");
const profile = require("./commands/profile");

program
  .name("insighta-cli")
  .description("CLI for Insighta Labs+ backend API")
  .version("1.0.0");

/**
 * SEARCH
 */
program
  .command("search <query>")
  .description("Search profiles using NLP query")
  .action(async (query) => {
    await search(query);
  });

/**
 * PROFILE BY ID
 */
program
  .command("profile <id>")
  .description("Get profile by ID")
  .action(async (id) => {
    await profile(id);
  });

program.parse();
