import inquirer from "inquirer";
import chalk from "chalk";
import { ConfigManager } from "../lib/Config";
import { TemplateManager } from "../lib/TemplateManager";

export async function researchCommand() {
  const configManager = new ConfigManager();
  const templateManager = new TemplateManager();

  if (!(await configManager.exists())) {
    console.log(
      chalk.red("Error: AI DevKit not initialized. Run `ai-devkit init` first.")
    );
    return;
  }

  console.log(chalk.blue("\nSetting up research templates...\n"));

  try {
    // Copy research command template
    const commandFile = await templateManager.copyResearchCommandTemplate();
    console.log(
      chalk.green(`✓ Created research command template: ${commandFile}`)
    );

    // Copy research phase template
    const phaseFile = await templateManager.copyResearchPhaseTemplate();
    console.log(chalk.green(`✓ Created research phase template: ${phaseFile}`));

    console.log(chalk.green("\n✨ Research templates created successfully!\n"));
    console.log(chalk.blue("Next steps:"));
    console.log(
      "  • Use `/research-command` in your AI development environment"
    );
    console.log(
      "  • Follow the research phase template for structured investigations"
    );
    console.log("  • Document your findings using the provided structure\n");
  } catch (error) {
    console.log(
      chalk.red("✗ Failed to create research templates:"),
      error instanceof Error ? error.message : error
    );
  }
}
