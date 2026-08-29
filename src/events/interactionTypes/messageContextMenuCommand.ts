import { ContextMenuCommandInteraction } from "discord.js";

function onMessageContextMenuCommand(
  interaction: ContextMenuCommandInteraction,
) {
  const { client } = interaction;
  const command = client.selectMenus.messageContext.get(interaction.id);
  if (!command) return;
  command.execute(interaction);
}
export default onMessageContextMenuCommand;
