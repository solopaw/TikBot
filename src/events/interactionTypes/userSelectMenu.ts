import { UserSelectMenuInteraction } from "discord.js";

function onUserSelectMenu(interaction: UserSelectMenuInteraction) {
  const { client } = interaction;
  const menu = client.selectMenus.user.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onUserSelectMenu;
