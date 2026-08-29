import { ContextMenuCommandInteraction } from "discord.js";

function onContextMenuCommand(interaction: ContextMenuCommandInteraction) {
  const { client } = interaction;
  const command = client.contextCommands.get(interaction.id);
  if (!command) return;
  command.execute(interaction);
}
export default onContextMenuCommand;
