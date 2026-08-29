import { StringSelectMenuInteraction } from "discord.js";

function onStringSelectMenu(interaction: StringSelectMenuInteraction) {
  const { client } = interaction;
  const menu = client.selectMenus.string.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onStringSelectMenu;
