import { ChannelSelectMenuInteraction } from "discord.js";

function onChannelSelectMenu(interaction: ChannelSelectMenuInteraction) {
  const { client } = interaction;
  const menu = client.selectMenus.channel.get(interaction.id);
  if (!menu) return;
  menu.execute(interaction);
}
export default onChannelSelectMenu;
