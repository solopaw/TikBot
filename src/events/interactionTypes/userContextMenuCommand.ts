import { UserContextMenuCommandInteraction } from "discord.js";

function onUserContextMenuCommand(
  interaction: UserContextMenuCommandInteraction,
) {
  const { client } = interaction;
  const menu = client.selectMenus.userContext.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onUserContextMenuCommand;
